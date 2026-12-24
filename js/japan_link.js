/* 日本疆域 → 日本历史地图（http://jk150531.github.io/nihon-map/）
 * 行为：hover 出现阴影 + 手型光标；点击整块日本 → 跳到日本地图的同一时期。
 * 年份映射：本站年份 clamp 到日本地图的 250—1912（太早取初年，太晚取末年）。
 * 独立文件，不改 app.js；渲染由 MutationObserver 跟随每帧重建。
 */
(function () {
  'use strict';
  window.__japanLinkLoaded = (window.__japanLinkLoaded || 0) + 1;

  var NIHON_BASE = 'https://jk150531.github.io/nihon-map/';
  var NIHON_V = 'nihon4';
  var MIN_YEAR = 250;
  var MAX_YEAR = 1912;
  var JP_RE = /(日本|大和|倭|邪马台|弥生)/;
  var CLS = 'is-japan-link';
  var HOT = 'jp-hot';
  var NS = 'http://www.w3.org/2000/svg';
  /* 触屏防误触：手指在日本上按住不足这个时长就算普通点按，不跳站；
     鼠标 / 触控笔不受此限，点按即跳。 */
  var TOUCH_MIN_HOLD_MS = 350;
  var hot = null;
  var suppress = false;

  function isJapan(title) {
    return !!title && JP_RE.test(title) && title.indexOf('大食') < 0 && title.indexOf('倭马亚') < 0;
  }

  /* 有些年代（如前 770—350）这一带根本没有日本政权要素，整块列岛是空白。
     这时用一层透明的列岛轮廓热区顶上，保证「点日本」在任何年代都可用。 */
  function ensureHotzone(hasNative) {
    var rig = document.getElementById('camera-rig');
    if (!rig) return;
    if (!hot || !hot.parentNode) {
      hot = document.createElementNS(NS, 'g');
      hot.setAttribute('id', 'jp-link-layer');
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('id', 'jp-link-hit');
      p.setAttribute('class', HOT);
      p.setAttribute('d', window.__JAPAN_PATH_D || '');
      p.setAttribute('role', 'link');
      p.setAttribute('aria-label', '日本 · 打开日本历史地图');
      hot.appendChild(p);
      rig.appendChild(hot);
    } else if (rig.lastElementChild !== hot && !suppress) {
      suppress = true;
      rig.appendChild(hot);
      setTimeout(function () { suppress = false; }, 0);
    }
    if (hot.classList) hot.classList.toggle('is-active', !hasNative);
  }

  function currentYear() {
    var app = window.atlasApp;
    if (app && typeof app.year === 'number' && isFinite(app.year)) return app.year;
    var m = /[?&]year=(-?\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : MIN_YEAR;
  }

  function nihonUrl() {
    var y = currentYear();
    y = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(y)));
    return NIHON_BASE + '?year=' + y + '&v=' + NIHON_V;
  }

  /* 前 770—350 那几帧，这一带没有日本政权要素，只有「岛夷诸部」这类邻近岛民注记
     （挂在 #grp-polities 里，class 是 polity-shape neighbor，且不带 data-polity-title，
     名字就是元素里的文字）。屏幕上真正看得见、点得着的是它；只挂一块透明的列岛
     轮廓热区，用户点到的就是一块没反应的地。所以：没有原生日本要素时，把邻近注记里
     带「岛夷 / 倭人 / 列岛」的那几块也当成日本入口，有原生日本要素时立刻摘掉。 */
  var PRE_JP_RE = /(岛夷|倭人|列岛)/;
  function nameOf(el) {
    return el.getAttribute('data-polity-title') || el.textContent || '';
  }
  function link(el, name) {
    el.classList.add(CLS);
    el.setAttribute('role', 'link');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', (name || '日本') + ' · 打开日本历史地图');
    /* 不要设 title：浏览器原生的黑色提示框会一直挂在鼠标下面。 */
    if (el.hasAttribute('title')) el.removeAttribute('title');
  }
  function unlink(el) {
    el.classList.remove(CLS);
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
    el.removeAttribute('aria-label');
  }

  function mark() {
    var grp = document.getElementById('grp-polities');
    if (!grp) return;
    var nodes = grp.querySelectorAll('.polity-shape, .polity-caption');
    var native = 0, plan = [];
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var name = nameOf(el);
      var isNative = isJapan(name);
      if (isNative) native++;
      plan.push({ el: el, name: name, isNative: isNative });
    }
    for (var j = 0; j < plan.length; j++) {
      var it = plan[j];
      var ok = it.isNative || (native === 0 && PRE_JP_RE.test(it.name));
      if (ok) {
        if (!it.el.classList.contains(CLS)) link(it.el, it.name);
      } else if (it.el.classList.contains(CLS)) {
        unlink(it.el);
      }
    }
    ensureHotzone(native > 0);
    scheduleKeyEntry();
  }

  function openNihon(e, silent) {
    if (e && !silent) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    window.open(nihonUrl(), '_blank', 'noopener');
  }

  function onClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.' + CLS) || t.closest('.' + HOT)) openNihon(e);
  }

  /* app.js 在 pointerdown 时把指针捕获到 <svg> 上，真实点击的 click.target 会变成
     svg 本身而不是那块 path，所以不能只靠 click 判断。这里改用坐标命中：
     pointerdown 记下起点命中的元素，pointerup 时位移仍很小且起点是日本，才触发。 */
  var down = null;
  var suppressClick = false;
  /* 同时按下的指针数：>1 说明是双指缩放/多指操作，这种情况一律不跳站 */
  var activePtr = 0;
  var lastPtrAt = 0;
  /* 触屏快速点按标记：这次 click 放行给主站自己的选中/提示，不再拦去跳站 */
  var tapPass = false;

  /* 命中不能用 elementFromPoint：pointerdown 那一下实测会落在 app 的
     <rect id="ocean-bg"> 上（它压在疆域之上），elementsFromPoint 又拿不到 SVG 子元素。
     这里直接做几何判定：把屏幕坐标反算到该元素自己的坐标系，再问 isPointInFill。
     列岛细、海峡窄，1.75px 的描边根本抠不住，所以给 6px 容差：以点击点为心取 9 个
     偏移点，任一点落在填充或描边内就算命中。 */
  var HIT_TOL = 6;
  var HIT_OFF = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1],
    [0.707, 0.707], [-0.707, 0.707], [0.707, -0.707], [-0.707, -0.707]];
  function pointIn(el, x, y) {
    if (!el || !el.ownerSVGElement) return false;
    try {
      var m = el.getScreenCTM();
      if (!m) return false;
      var inv = m.inverse();
      var sp = el.ownerSVGElement.createSVGPoint();
      for (var i = 0; i < HIT_OFF.length; i++) {
        sp.x = x + HIT_OFF[i][0] * HIT_TOL;
        sp.y = y + HIT_OFF[i][1] * HIT_TOL;
        var p = sp.matrixTransform(inv);
        if (el.isPointInFill && el.isPointInFill(p)) return true;
        if (el.isPointInStroke && el.isPointInStroke(p)) return true;
      }
      return false;
    } catch (err) {
      return false;
    }
  }

  /* 压在地图上的 HTML 控件（搜索框、按钮、时间轴…）底下也压着日本政权填充，
     纯几何命中会把"点控件"误判成"点日本"，这里先判顶层元素是不是地图 SVG 自己。 */
  function overUI(x, y) {
    var svg = document.getElementById('atlas-svg');
    var el = document.elementFromPoint(x, y);
    if (!svg || !el) return true;
    return !svg.contains(el);
  }

  function hitJapan(x, y) {
    if (overUI(x, y)) return false;
    var els = document.querySelectorAll('.' + CLS);
    for (var i = 0; i < els.length; i++) {
      if (pointIn(els[i], x, y)) return true;
    }
    /* 这一带没有原生日本政权要素时，靠透明列岛热区顶上，不能因为 els 为空就提前返回 */
    var layer = document.getElementById('jp-link-layer');
    if (layer && layer.classList && layer.classList.contains('is-active')) {
      if (pointIn(document.getElementById('jp-link-hit'), x, y)) return true;
    }
    return false;
  }

  /* 日本列岛被取景挤到画布东南角，1280×900、8px 网格实测：700/1200/1700 年它的
     几何采样点有 456—785 个，但真能点到的只有 17 个（可点率 2—4%），而且那条窄带
     还压着侧栏折叠按钮。鼠标要精确落进 40px 的缝里才跳，看着就是「点日本不跳」。
     判据跟印度站同一套：真可点数不到 40，就在图例末尾补一行入口，点按直达日本站
     当年；可点面积恢复（比如折叠侧栏把画布放宽）就自动撤掉。 */
  var KEY_BTN_ID = 'japan-key-entry';
  var keyTimer = 0;
  function usablePoints() {
    var svg = document.getElementById('atlas-svg');
    var els = document.querySelectorAll('#grp-polities .polity-shape.' + CLS);
    if (!svg || !els.length) return 0;
    var W = window.innerWidth, H = window.innerHeight, n = 0;
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      var x0 = Math.max(4, Math.round(r.left));
      var x1 = Math.min(W - 8, Math.round(r.right));
      var y0 = Math.max(60, Math.round(r.top));
      var y1 = Math.min(H - 60, Math.round(r.bottom));
      for (var x = x0; x <= x1; x += 8) {
        for (var yy = y0; yy <= y1; yy += 8) {
          /* 只数「真会跳」的点：顶层元素就是这块形状本身（或它的热区），
             而且落在填充/描边里。顶上是 ocean-bg 或被 HTML 控件盖住的都不算——
             那正是鼠标点下去没反应的地方。 */
          var t = document.elementFromPoint(x, yy);
          if (!t || !svg.contains(t)) continue;
          if (!(t === els[i] || (t.closest && t.closest('.' + CLS) === els[i]))) continue;
          if (pointIn(els[i], x, yy)) n++;
        }
      }
    }
    return n;
  }
  function ensureKeyEntry() {
    var key = document.getElementById('map-key');
    var btn = document.getElementById(KEY_BTN_ID);
    var hasShape = !!document.querySelector('#grp-polities .polity-shape.' + CLS);
    var lyr = document.getElementById('jp-link-layer');
    /* 没有原生日本政权时实际点的是透明列岛热区，同样只有一条窄缝，一并给入口 */
    var hotOn = !!(lyr && lyr.classList && lyr.classList.contains('is-active'));
    var need = hotOn || (hasShape && usablePoints() < 40);
    if (!need) { if (btn && btn.parentNode) btn.parentNode.removeChild(btn); return; }
    if (!key) return;
    if (btn && btn.parentNode === key) return;
    if (!btn) {
      btn = document.createElement('button');
      btn.id = KEY_BTN_ID;
      btn.type = 'button';
      btn.className = 'key-sister-link';
      btn.textContent = '日本史地图 ↗';
      btn.setAttribute('aria-label', '打开日本历史地图（同年）');
      btn.addEventListener('click', function (e) { openNihon(e); }, true);
    }
    key.appendChild(btn);
  }
  /* 采样要摸 elementFromPoint，别塞进 mark() 的风暴里：合并成 300ms 一次 */
  function scheduleKeyEntry() {
    if (keyTimer) return;
    keyTimer = setTimeout(function () { keyTimer = 0; ensureKeyEntry(); }, 300);
  }
  function watchKey() {
    var key = document.getElementById('map-key');
    if (!key) { setTimeout(watchKey, 500); return; }
    new MutationObserver(function () { scheduleKeyEntry(); }).observe(key, { childList: true });
  }

  function onPointerDown(e) {
    /* 上一次手势结束 3 秒后还没收到 up 的，视为漏掉的指针，计数归零 */
    if (Date.now() - lastPtrAt > 3000) activePtr = 0;
    lastPtrAt = Date.now();
    activePtr++;
    down = { x: e.clientX, y: e.clientY, jp: hitJapan(e.clientX, e.clientY), pid: e.pointerId, type: e.pointerType, t0: Date.now() };
  }

  /* app.js 会把指针捕获到 <svg> 上做拖拽。跳走之前把它交还，
     否则回到这个标签页时光标还「抓」在地图上，鼠标一动就拖图（看着像被锁在日本）。 */
  function releasePointer(pid) {
    try {
      var svg = document.getElementById('atlas-svg');
      if (svg && pid != null && svg.hasPointerCapture && svg.hasPointerCapture(pid)) {
        svg.releasePointerCapture(pid);
      }
    } catch (err) { /* 忽略 */ }
    try {
      var body = document.body;
      if (body && body.style && body.style.cursor === 'grabbing') body.style.cursor = '';
    } catch (err2) { /* 忽略 */ }
  }

  function dropFocus() {
    setTimeout(function () {
      try {
        var a = document.activeElement;
        if (a && a.blur && a !== document.body) a.blur();
        var svg = document.getElementById('atlas-svg');
        if (svg && svg.focus) svg.blur();
      } catch (err) { /* 忽略 */ }
    }, 0);
  }

  /* 跳到日本地图后，把残留的黑底悬停提示收起来（鼠标还停在日本上时它会一直挂着） */
  function hideHoverTip() {
    var tip = document.getElementById('hover-tip');
    if (!tip) return;
    tip.style.opacity = '0';
    tip.style.visibility = 'hidden';
    setTimeout(function () {
      tip.style.opacity = '';
      tip.style.visibility = '';
    }, 1200);
  }

  function onPointerUp(e) {
    /* 指针计数先结算再判 down：漏一个 up 会让计数永久 >1，之后所有触屏点按都被当成多指而失效 */
    var multi = activePtr > 1;
    if (activePtr > 0) activePtr--;
    if (!down) return;
    var dx = Math.abs(e.clientX - down.x);
    var dy = Math.abs(e.clientY - down.y);
    var jp = down.jp && dx < 8 && dy < 8;
    var pid = down.pid;
    var type = down.type || 'mouse';
    var dwell = Date.now() - down.t0;
    down = null;
    /* 触屏：只要没有位移（dx/dy<8，已经在 jp 里判过）且不是多指，
       一次干净的点按就该跳——手机上没人会把「长按 0.35 秒」当点击，
       这条阈值以前把绝大多数正常点按都吞了。长按阈值只留作兜底常量。 */
    var wantOpen = jp && (type !== 'touch' || !multi);
    if (wantOpen) {
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 400);
      /* 关键：这里绝不能 stopImmediatePropagation。
         app.js 把指针捕获到 <svg>，靠自己的 pointerup 收尾拖拽状态；
         吞掉这个事件会让地图卡在「拖动中」，鼠标怎么移都在拖地图，像被锁在日本上。 */
      openNihon(e, true);
      releasePointer(pid);
      hideHoverTip();
      dropFocus();
    } else if (jp && type === 'touch') {
      tapPass = true;
      setTimeout(function () { tapPass = false; }, 500);
    }
  }

  function onClickCapture(e) {
    if (suppressClick) {
      /* 只吞这一次紧随其后的 click（防重复打开、防右侧面板误切）；
         pointerup 已经让 app 正常收尾，所以这里阻止传播不会再卡住拖拽。 */
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      return;
    }
    if (tapPass) {
      /* 触屏快速点按：不拦事件，交给主站自己的选中 / 提示 */
      tapPass = false;
      return;
    }
    onClick(e);
  }

  function onKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (t && t.classList && t.classList.contains(CLS)) openNihon(e);
  }

  function boot() {
    var grp = document.getElementById('grp-polities');
    if (!grp) { setTimeout(boot, 300); return; }
    mark();
    // 挂到 document 捕获阶段：抢在 app.js 的 svg 级监听之前，避免先触发现有的聚焦/拖拽
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('pointercancel', function () { down = null; if (activePtr > 0) activePtr--; }, true);
    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('keydown', onKey, true);
    var mo = new MutationObserver(function () { mark(); });
    mo.observe(grp, { childList: true, subtree: false });
    var svg = document.getElementById('atlas-svg');
    if (svg) {
      new MutationObserver(function () { mark(); }).observe(svg, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-polity-title', 'd']
      });
    }
    watchKey();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

