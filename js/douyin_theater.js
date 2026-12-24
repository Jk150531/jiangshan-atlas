(function () {
  'use strict';

  let HistoricalAtlasController = null;

  const PLAYER_BASE = 'https://open.douyin.com/player/video?vid=';
  const SHARE_BASE = 'https://www.iesdouyin.com/share/video/';
  // 地图定位动画播多久之后，视频开始铺满全屏。
  // 事件剧场的镜头推进是 PUSH_MS=1150ms，落点脉冲在其后 150ms 出现，
  // 留到 4 秒足够看清「推到哪里、落在哪」，再交给视频。
  const LEAD_MS = 4000;

  const esc = (s) =>
    String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function yearLabel(year) {
    if (year == null) return '';
    return year <= 0 ? `公元前 ${-year} 年` : `公元 ${year} 年`;
  }

  class DouyinTheaterMixin {
    _dyKey(dynasty, m) {
      if (!dynasty || !m) return null;
      const dyKey = dynasty.key || dynasty.keyZh || dynasty.name;
      if (dyKey == null || m.year == null) return null;
      return `${dyKey}:${m.year}`;
    }

    _findDouyinVideo(dynasty, m) {
      const pool = (typeof window !== 'undefined' && window.DOUYIN_EVENT_VIDEOS) || null;
      if (!pool) return null;
      const key = this._dyKey(dynasty, m);
      if (!key) return null;
      const hit = pool[key];
      if (!hit || !hit.videoId) return null;
      return hit;
    }

    _hasDouyinVideo(dynasty, m) {
      return Boolean(this._findDouyinVideo(dynasty, m));
    }

    // 统一入口：有视频就按「地图动画 → 4 秒 → 问一句要不要看 → 全屏」走，返回 true；
    // 没有视频返回 false，调用方照原样继续。这样各点击入口都只多一行。
    _tryEventVideo(dynasty, m) {
      this._cancelDouyinSchedule();
      if (!this._hasDouyinVideo(dynasty, m)) return false;
      const played = typeof this._playEventTheater === 'function' &&
        Boolean(this._playEventTheater(dynasty, m));
      if (played) this._scheduleDouyinVideo(dynasty, m, LEAD_MS);
      else this._askDouyinVideo(dynasty, m);
      return true;
    }

    // ---- 定时器：先放地图动画，到点再问要不要看 ----
    _cancelDouyinSchedule() {
      if (this.__dyLeadTimer) {
        clearTimeout(this.__dyLeadTimer);
        this.__dyLeadTimer = null;
      }
      this._hideDouyinAsk();
    }

    _scheduleDouyinVideo(dynasty, m, delayMs) {
      this._cancelDouyinSchedule();
      const wait = typeof delayMs === 'number' ? delayMs : LEAD_MS;
      this.__dyLeadTimer = setTimeout(() => {
        this.__dyLeadTimer = null;
        this._askDouyinVideo(dynasty, m);
      }, wait);
      return true;
    }

    // ---- 确认条：地图动画播完，先问一句，不替用户决定 ----
    _douyinAskRoot() {
      let root = document.querySelector('.dy-ask');
      if (root) return root;

      root = document.createElement('div');
      root.className = 'dy-ask is-hidden';
      root.setAttribute('role', 'dialog');
      root.innerHTML =
        '<div class="dy-ask-card">' +
        '  <div class="dy-ask-head"><span class="dy-ask-era"></span><span class="dy-ask-title"></span></div>' +
        '  <div class="dy-ask-meta"></div>' +
        '  <div class="dy-ask-actions">' +
        '    <button type="button" class="dy-ask-no">先不用</button>' +
        '    <button type="button" class="dy-ask-yes">播放讲解</button>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(root);

      root.querySelector('.dy-ask-yes').addEventListener('click', (e) => {
        e.stopPropagation();
        const t = this.__dyAskTarget;
        this._hideDouyinAsk();
        if (t) this._playDouyinVideo(t.dynasty, t.m);
      });
      root.querySelector('.dy-ask-no').addEventListener('click', (e) => {
        e.stopPropagation();
        this._hideDouyinAsk();
      });
      // 点在卡片外的暗区等于「先不用」
      root.addEventListener('click', (e) => {
        if (e.target === root) this._hideDouyinAsk();
      });
      return root;
    }

    _askDouyinVideo(dynasty, m) {
      const hit = this._findDouyinVideo(dynasty, m);
      if (!hit) return false;
      const root = this._douyinAskRoot();
      if (!root) return false;

      // 地图动画到此收工，把推近后的实时地图还给用户，落点还留在上面
      if (typeof this._stopEventTheater === 'function') this._stopEventTheater();

      this.__dyAskTarget = { dynasty, m };
      root.querySelector('.dy-ask-era').textContent = yearLabel(m.year);
      root.querySelector('.dy-ask-title').textContent = this._dyShortTitle(m);
      const meta = [];
      if (hit.author) meta.push('@' + String(hit.author).trim());
      if (Number(hit.commentCount) > 0) meta.push(Number(hit.commentCount).toLocaleString('zh-CN') + ' 条评论');
      if (hit.likeCount) meta.push(Number(hit.likeCount).toLocaleString('zh-CN') + ' 赞');
      root.querySelector('.dy-ask-meta').textContent = meta.length ? meta.join(' · ') : '抖音上有这条事件的讲解视频';

      root.classList.remove('is-hidden');
      root.classList.remove('is-open');
      void root.offsetWidth;
      root.classList.add('is-open');
      return true;
    }

    _hideDouyinAsk() {
      const root = document.querySelector('.dy-ask');
      if (!root || root.classList.contains('is-hidden')) return;
      root.classList.remove('is-open');
      root.classList.add('is-hidden');
    }

    _dyShortTitle(m) {
      const headline = String((m && m.headline) || '').trim();
      const colonAt = headline.search(/[：:]/);
      let short = colonAt > 1 ? headline.slice(0, colonAt).trim() : '';
      if (!short) {
        const commaAt = headline.search(/[，,；;。]/);
        short = commaAt > 1 ? headline.slice(0, commaAt).trim() : headline;
      }
      if (short.length > 18) short = short.slice(0, 18);
      return short;
    }

    // ---- DOM：没有外框，只有视频本身 ----
    _douyinRoot() {
      let root = document.querySelector('.dy-theater');
      if (root) return root;

      root = document.createElement('div');
      root.className = 'dy-theater is-hidden';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.innerHTML =
        '<div class="dy-stage">' +
        '  <div class="dy-frame"></div>' +
        '</div>' +
        '<div class="dy-caption"><span class="dy-era"></span><span class="dy-title"></span></div>' +
        '<a class="dy-open-app" target="_blank" rel="noopener">在抖音打开</a>' +
        '<button type="button" class="dy-close" aria-label="关闭视频">×</button>';
      document.body.appendChild(root);

      // 兜底出口：手机上若嵌入式播放器空白/无法播放，点这里直接去抖音看同一条
      const openApp = root.querySelector('.dy-open-app');
      if (openApp) {
        openApp.addEventListener('click', (e) => e.stopPropagation());
      }

      root.querySelector('.dy-close').addEventListener('click', (e) => {
        e.stopPropagation();
        this._closeDouyinVideo();
      });
      root.addEventListener('click', (e) => {
        // 点在视频以外的暗区即退出，但点在视频上不退出
        if (e.target === root || e.target.classList.contains('dy-stage')) {
          this._closeDouyinVideo();
        }
      });
      if (!this.__dyEscBound) {
        this.__dyEscBound = true;
        this.__dyEscHandler = (e) => {
          if (e.key === 'Escape') {
            this._hideDouyinAsk();
            this._closeDouyinVideo();
          }
        };
        document.addEventListener('keydown', this.__dyEscHandler);
      }
      return root;
    }

    // ---- 兜底：视频被作者删除/下架后，官方嵌入页仍是 200，页面里只会空白。
    // 所以不做「探测是否失效」（探测不可靠），改成永远给一条不会 404 的搜索出口。
    _dySearchUrl(hit, m) {
      const q = (hit && String(hit.title || '').trim()) || this._dyShortTitle(m) || '';
      const clean = q.replace(/\s*#\S+/g, '').replace(/[【】\[\]]/g, ' ').trim();
      const kw = clean ? clean.slice(0, 40) : yearLabel(m && m.year);
      return 'https://www.douyin.com/search/' + encodeURIComponent(kw || '历史');
    }

    _dyFallbackRoot() {
      let node = document.querySelector('.dy-fallback');
      if (node) return node;
      node = document.createElement('div');
      node.className = 'dy-fallback is-hidden';
      node.innerHTML =
        '<span class="dy-fallback-text">视频打不开？可能已被作者删除或限流</span>' +
        '<a class="dy-fallback-search" target="_blank" rel="noopener">去抖音搜这条事件</a>';
      const stage = document.querySelector('.dy-theater .dy-stage');
      if (stage) stage.appendChild(node);
      return node;
    }

    _showDyFallback(hit, m) {
      const node = this._dyFallbackRoot();
      if (!node) return;
      const link = node.querySelector('.dy-fallback-search');
      if (link) link.href = this._dySearchUrl(hit, m);
      node.classList.remove('is-hidden');
    }

    // 候选链：主视频 + backupIds。主视频被删/下架时自动换下一个，都挂才给搜索出口。
    _dyIds(hit) {
      const ids = [];
      if (hit && hit.videoId) ids.push(hit.videoId);
      if (hit && Array.isArray(hit.backupIds)) {
        for (const id of hit.backupIds) if (id && ids.indexOf(id) < 0) ids.push(id);
      }
      return ids;
    }

    _playDouyinVideo(dynasty, m, idx) {
      const hit = this._findDouyinVideo(dynasty, m);
      if (!hit) return false;

      const root = this._douyinRoot();
      if (!root) return false;

      // 视频接管画面，地图动画到此为止
      if (typeof this._stopEventTheater === 'function') this._stopEventTheater(true);

      root.querySelector('.dy-era').textContent = yearLabel(m.year);
      root.querySelector('.dy-title').textContent = this._dyShortTitle(m);

      const frame = root.querySelector('.dy-frame');
      frame.innerHTML = '';
      const fb = document.querySelector('.dy-fallback');
      if (fb) fb.classList.add('is-hidden');

      const ids = this._dyIds(hit);
      const cur = typeof idx === 'number' && idx >= 0 && idx < ids.length ? idx : 0;
      if (cur === 0) this.__dyRetry = 0;
      const vid = ids[cur] || '';
      this.__dyTarget = { dynasty, m };

      const iframe = document.createElement('iframe');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allowfullscreen', '');
      // iOS 上必须显式声明 playsinline，否则内嵌视频会被系统强制接管成全屏原生播放器
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('webkit-playsinline', '');
      iframe.setAttribute('referrerpolicy', 'unsafe-url');
      iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      iframe.setAttribute('title', hit.title ? `抖音：${hit.title}` : '事件讲解视频');
      iframe.src = PLAYER_BASE + encodeURIComponent(vid) + '&autoplay=1';
      frame.appendChild(iframe);

      // 看门狗：嵌入页 12 秒内没有任何渲染信号，就当这条失效/被限流。
      // 还有备用候选就先自动换下一条（最多换到候选用完），都不行才亮搜索出口。
      const tryNext = () => {
        if (cur + 1 < ids.length) {
          this.__dyRetry = (this.__dyRetry || 0) + 1;
          this._playDouyinVideo(dynasty, m, cur + 1);
          return true;
        }
        this._showDyFallback(hit, m);
        return false;
      };
      if (this.__dyWatchdog) clearTimeout(this.__dyWatchdog);
      this.__dyWatchdog = setTimeout(() => {
        this.__dyWatchdog = null;
        tryNext();
      }, 12000);
      iframe.addEventListener('load', () => {
        if (this.__dyWatchdog) {
          clearTimeout(this.__dyWatchdog);
          this.__dyWatchdog = null;
        }
      });
      iframe.addEventListener('error', () => tryNext());

      // 兜底链接同步到当前这条视频
      const openApp = root.querySelector('.dy-open-app');
      if (openApp) {
        openApp.href = 'https://www.douyin.com/video/' + encodeURIComponent(vid);
      }

      // 先显示再下一帧加 is-open，否则 scale 过渡不会触发
      root.classList.remove('is-hidden');
      root.classList.remove('is-open');
      void root.offsetWidth;
      root.classList.add('is-open');

      const vf = this._id && this._id('viewport-frame');
      if (vf) vf.classList.add('dy-theater-open');
      return true;
    }

    _closeDouyinVideo() {
      this._cancelDouyinSchedule();
      if (this.__dyWatchdog) {
        clearTimeout(this.__dyWatchdog);
        this.__dyWatchdog = null;
      }
      const root = document.querySelector('.dy-theater');
      if (!root) return;
      root.classList.remove('is-open');
      root.classList.add('is-hidden');
      root.querySelector('.dy-frame').innerHTML = '';
      const fb = document.querySelector('.dy-fallback');
      if (fb) fb.classList.add('is-hidden');
      const vf = this._id && this._id('viewport-frame');
      if (vf) vf.classList.remove('dy-theater-open');
    }
  }

  function install(Ctrl) {
    HistoricalAtlasController = Ctrl;
    Ctrl._extendPrototype(DouyinTheaterMixin);
  }

  if (typeof window === 'undefined') return;
  // 供 index.html 的缓存自愈逻辑判断「拿到的是不是新版脚本」
  window.__DOUYIN_THEATER_VER = 'dy9';
  const readyCtrl = window.HistoricalAtlasController;
  if (readyCtrl && typeof readyCtrl._extendPrototype === 'function') {
    install(readyCtrl);
  } else {
    (window.__ATLAS_MIXINS = window.__ATLAS_MIXINS || []).push(install);
  }
})();
