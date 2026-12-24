// Cloudflare Pages · _worker.js (Advanced Mode)
// 职责：1) 访问统计 API  2) 拦截历史残留文件  3) 蜜罐  4) 其余交静态资源
// 说明：本版本不含 UA 黑名单、不含 Sec-Fetch 校验、不做任何限频，
//       对正常浏览器与站内 webview 零影响。
// 依赖：Pages 项目已绑定 D1 数据库（binding 名 jiangshan_stats）

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

const ONLINE_WINDOW_MS = 100 * 1000;
const MIN_VALID_MS = 3000;
const TZ_OFFSET_MS = 8 * 3600 * 1000;

// 蜜罐：正常页面不会请求这个路径，只有递归抓站工具会顺着隐藏链接找过来。
const HONEYPOT = '/__archivum-index.json';

// 不应公开的历史残留。Pages 部署是增量的，删掉的旧文件仍在 CDN 上，
// 历史源码备份（.bak）、构建产物（.map）、配置文件都可能被直接下载。
// 这里只做路径后缀判断，不可能误伤任何正常静态资源。
const BLOCKED_PATTERNS = [
  /\.bak\d*$/i,
  /\.map$/i,
  /\.sql$/i,
  /\.toml$/i,
  /\.orig$/i,
  /\.rej$/i,
  /_worker\.js$/i,
  /_worker\.guard\.js$/i,
  /\.git\b/i,
  /\.ds_store$/i,
  /thumbs\.db$/i,
];

function isBlockedArtifact(pathname) {
  return BLOCKED_PATTERNS.some((re) => re.test(pathname));
}

// 静态资源后缀。Pages 开了 SPA 兜底，缺失的静态文件会回落成 index.html（200 + text/html），
// 浏览器随后按 /assets/* 的 7 天缓存把它存起来 —— PWA 图标一旦这样被"缓存成网页"，
// 安装校验就会一直失败。所以这类路径要还原成真正的 404。
const STATIC_ASSET_RE =
  /\.(png|jpg|jpeg|gif|webp|avif|svg|ico|css|js|mjs|json|webmanifest|woff|woff2|ttf|otf|eot|mp4|webm|glb|gltf|csv|txt|xml|pdf)$/i;

function deny() {
  // 不暴露具体原因
  return new Response(
    '<!doctype html><html><head><meta charset="utf-8"><title>403</title></head>' +
      '<body style="font:14px/1.6 system-ui;padding:48px;color:#666">' +
      '<h1 style="font-size:18px">403</h1><p>Access denied.</p></body></html>',
    { status: 403, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function beijingDayStart(now) {
  const shifted = now + TZ_OFFSET_MS;
  return Math.floor(shifted / 86400000) * 86400000 - TZ_OFFSET_MS;
}

async function handleHb(request, env) {
  let body = {};
  try {
    const text = await request.text();
    if (text) body = JSON.parse(text);
  } catch (_) {
    return json({ ok: false, error: 'bad body' }, 400);
  }

  const sid = String(body.sid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
  if (!sid) return json({ ok: false, error: 'missing sid' }, 400);

  const now = Date.now();
  // 关键：存储键按「北京日」分桶。sid 本身是设备/浏览器的稳定标识，
  // 若直接用它当主键，同一个回访者的 first_seen 永远是第一次访问的那天，
  // 于是 today_uv / today_valid_sessions / hourly_today 全部恒为 0。
  // 加上日期后缀后，每人每天一行，今日口径才成立。
  const dayKey = new Date(now + TZ_OFFSET_MS).toISOString().slice(0, 10).replace(/-/g, '');
  const visitKey = `${sid}@${dayKey}`;
  const page = String(body.page || '/').slice(0, 180);
  const country = request.headers.get('CF-IPCountry') || '';
  const ua = (request.headers.get('User-Agent') || '').slice(0, 160);
  const ref = String(body.ref || '').slice(0, 180);

  try {
    await env.jiangshan_stats
      .prepare(
        `INSERT INTO visits (sid, first_seen, last_seen, page, country, ua, ref)
         VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6)
         ON CONFLICT(sid) DO UPDATE SET
           last_seen = ?2,
           page = excluded.page`
      )
      .bind(visitKey, now, page, country, ua, ref)
      .run();
  } catch (e) {
    return json({ ok: false, error: String(e).slice(0, 160) }, 500);
  }
  return json({ ok: true, ts: now });
}

async function handleStats(env) {
  const now = Date.now();
  const dayStart = beijingDayStart(now);

  try {
    const online = await env.jiangshan_stats
      .prepare('SELECT COUNT(*) AS n FROM visits WHERE last_seen > ?1')
      .bind(now - ONLINE_WINDOW_MS)
      .first();

    const today = await env.jiangshan_stats
      .prepare(
        `SELECT
           COUNT(*) AS uv,
           SUM(CASE WHEN last_seen - first_seen >= ?2 THEN 1 ELSE 0 END) AS valid,
           AVG(CASE WHEN last_seen - first_seen >= ?2 THEN last_seen - first_seen END) AS avg_ms,
           MAX(CASE WHEN last_seen - first_seen >= ?2 THEN last_seen - first_seen END) AS max_ms
         FROM visits
         WHERE first_seen >= ?1`
      )
      .bind(dayStart, MIN_VALID_MS)
      .first();

    const buckets = await env.jiangshan_stats
      .prepare(
        `SELECT
           SUM(CASE WHEN d < 60000 THEN 1 ELSE 0 END) AS lt1m,
           SUM(CASE WHEN d >= 60000 AND d < 300000 THEN 1 ELSE 0 END) AS m1_5,
           SUM(CASE WHEN d >= 300000 AND d < 900000 THEN 1 ELSE 0 END) AS m5_15,
           SUM(CASE WHEN d >= 900000 THEN 1 ELSE 0 END) AS gt15
         FROM (
           SELECT last_seen - first_seen AS d
           FROM visits
           WHERE first_seen >= ?1 AND last_seen - first_seen >= ?2
         )`
      )
      .bind(dayStart, MIN_VALID_MS)
      .first();

    const total = await env.jiangshan_stats.prepare('SELECT COUNT(*) AS n FROM visits').first();
    const firstEver = await env.jiangshan_stats.prepare('SELECT MIN(first_seen) AS t FROM visits').first();

    const hourly = await env.jiangshan_stats
      .prepare(
        `SELECT CAST((first_seen + ?2) / 3600000 AS INTEGER) % 24 AS h, COUNT(*) AS n
         FROM visits WHERE first_seen >= ?1 GROUP BY h ORDER BY h`
      )
      .bind(dayStart, TZ_OFFSET_MS)
      .all();

    return json({
      ok: true,
      ts: now,
      day_start_ts: dayStart,
      online: online?.n ?? 0,
      today_uv: today?.uv ?? 0,
      today_valid_sessions: today?.valid ?? 0,
      today_avg_ms: Math.round(today?.avg_ms ?? 0),
      today_max_ms: today?.max_ms ?? 0,
      buckets: {
        lt1m: buckets?.lt1m ?? 0,
        m1_5: buckets?.m1_5 ?? 0,
        m5_15: buckets?.m5_15 ?? 0,
        gt15: buckets?.gt15 ?? 0,
      },
      total_sessions: total?.n ?? 0,
      first_ever_ts: firstEver?.t ?? 0,
      hourly_today: (hourly?.results || []).map((r) => ({ h: r.h, n: r.n })),
    });
  } catch (e) {
    return json({ ok: false, error: String(e).slice(0, 200) }, 500);
  }
}

async function logHit(request, env, kind) {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || '';
    const ua = (request.headers.get('User-Agent') || '').slice(0, 160);
    const country = request.headers.get('CF-IPCountry') || '';
    const path = (new URL(request.url).pathname + '#' + kind).slice(0, 140);
    await env.jiangshan_stats
      .prepare('INSERT INTO crawler_hits (ip, ua, country, path, ts) VALUES (?1, ?2, ?3, ?4, ?5)')
      .bind(ip, ua, country, path, Date.now())
      .run();
  } catch (_) {}
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS });
    }

    if (path === '/api/hb') {
      if (request.method !== 'POST') return json({ ok: false, error: 'POST only' }, 405);
      return handleHb(request, env);
    }
    if (path === '/api/stats') {
      return handleStats(env);
    }

    if (path === HONEYPOT) {
      ctx.waitUntil(logHit(request, env, 'trap'));
      return deny();
    }

    if (isBlockedArtifact(path)) return deny();

    const res = await env.ASSETS.fetch(request);
    if (STATIC_ASSET_RE.test(path)) {
      const ct = res.headers.get('Content-Type') || '';
      if (res.status === 200 && ct.toLowerCase().indexOf('text/html') === 0) {
        return new Response('Not Found', {
          status: 404,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
        });
      }
    }
    return res;
  },
};
