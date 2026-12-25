/* 五天竺 → 五天竺图谱 · 印度历史地图（https://jk150531.github.io/bharat-map/）
 * 行为：hover 出现阴影 + 手型光标；点击南亚 / 印度次大陆政权 → 跳到印度地图同一时期。
 * 年份映射：本站年份 clamp 到印度地图的 -3300 — 1947（太早取初年，太晚取末年）。
 * 深链形态：?year=YYYY（query，不是 hash）。
 * 独立文件，不改 app.js；渲染由 MutationObserver 跟随每帧重建。
 * 与 japan_link.js / steppe_link.js 同构：pointerdown/up 坐标命中判定，规避 app.js 指针捕获。
 */
(function () {
  'use strict';
  window.__bharatLinkLoaded = (window.__bharatLinkLoaded || 0) + 1;

  var BHARAT_BASE = 'https://jk150531.github.io/bharat-map/';
  var MIN_YEAR = -3300;
  var MAX_YEAR = 1947;
  var CLS = 'is-bharat-link';
  var NS = 'http://www.w3.org/2000/svg';
  /* 触屏防误触：手指在南亚政权上按住不足这个时长就算普通点按，不跳站；
     鼠标 / 触控笔不受此限，点按即跳。 */
  var TOUCH_MIN_HOLD_MS = 350;

  /* 精确标题白名单：主站快照里实际出现过的南亚 / 次大陆政权 */
  var BHARAT_TITLES = new Set([
    /* 古印度 · 列国 */
    '摩揭陀', '中天竺（王玄策破敌）',
    /* 帝国 */
    '孔雀帝国', '贵霜帝国', '贵霜诸侯', '笈多帝国', '莫卧儿帝国',
    /* 中古政权 */
    '帕拉瓦王朝', '波罗王朝', '东遮娄其（文吉）', '普腊蒂哈腊', '拉其普特诸邦',
    '马拉塔帝国', '德里苏丹国', '伽色尼王朝', '迈索尔', '锡克（拉合尔）', '锡克帝国',
    /* 西北 · 喜马拉雅 */
    '阿富汗', '信德', '迦湿弥罗', '克什米尔 · 拉达克', '尼泊尔', '不丹',
    /* 孟加拉 · 近代 · 斯里兰卡 */
    '孟加拉国', '阿瓦', '印度土邦', '印度诸邦', '印度', '巴基斯坦',
    '英属印度', '锡兰', '锡兰（荷属）', '狮子国', '兰巴建那（狮子国）', '康提',
    /* 东北印度 */
    '楚蒂亚王国'
  ]);

  /* 兜底正则：白名单没列全、但明显是南亚次大陆政权的标题（先过排除表） */
  var BHARAT_RE = /(孔雀|贵霜|笈多|摩揭陀|帕拉瓦|波罗王朝|遮娄其|拉其普特|马拉塔|迈索尔|锡克|阿富汗|信德|迦湿弥罗|克什米尔|孟加拉|阿瓦|天竺|印度|巴基斯坦|德里苏丹|伽色尼|莫卧儿|尼泊尔|不丹|锡兰|僧伽罗|朱罗|羯陵|犍陀罗|迦摩|阿豪姆|毗奢耶|海得拉巴|特拉凡|巴赫曼尼|曷萨拉|雅达瓦|犀那|罗湿|东恒伽|帕拉马拉|乔汉|阿槃提|憍萨罗|俱卢|般遮罗|文伽|跋阇|迦尸|支提|摩蹉|秣菟罗|剑浮沙|阿湿波|哲罗|潘地亚|百乘|伐迦陀迦|迦昙婆|信度|迦拉丘里|美华尔|比贾普尔|戈尔孔达|马尔瓦尔|阿瓦德|印度河|恒河|德干|南印度|狮子国|兰巴建那|康提|普腊蒂哈腊|楚蒂亚|瞿折罗|波罗提诃罗)/;

  /* 排除：西亚 · 中亚 · 东南亚 · 青藏 · 东亚，不挂印度站 */
  var EXCLUDE_RE = /(波斯|大食|倭马亚|阿拔斯|哈里发|萨珊|萨法维|阿契美尼德|塞琉古|条支|安息|拜占庭|吐火罗|迦毕试|漕矩吒|骠国|阿拉干|兰纳|掸邦|勃固|缅|阿曼|马斯喀特|堕罗钵底|占城|真腊|高棉|暹罗|老挝|柬埔寨|三佛齐|室利佛逝|马来|满剌加|亚齐|爪哇|菲律宾|印度支那|交趾|安南|越南|泰人|孟族|缅甸|印度尼西亚|东印度|吐蕃|乌思藏|象雄|青藏|日本|新罗|百济|高丽|朝鲜|高句丽|渤海)/;

  function isBharat(title) {
    if (!title) return false;
    if (EXCLUDE_RE.test(title)) return false;
    if (BHARAT_TITLES.has(title)) return true;
    return BHARAT_RE.test(title);
  }

  function currentYear() {
    var app = window.atlasApp;
    if (app && typeof app.year === 'number' && isFinite(app.year)) return app.year;
    var m = /[?&]year=(-?\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : MIN_YEAR;
  }

  function bharatUrl() {
    var y = currentYear();
    y = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(y)));
    return BHARAT_BASE + '?year=' + y;
  }

  /* 印度次大陆在主站取景里被挤到画布西侧外，1280×900 实测真正点得到的只剩 x 0–10 一条，
     左侧还被 #map-key 图例压住（形状本身可见约 49px，但被图例盖掉）。
     所以判据用「真能点到的采样点数」而不是可见宽度：不到 6 个点就在图例里补一行入口，
     点击直达印度站当年；一旦恢复可点（例如折叠侧栏把画布放宽）就自动撤掉。 */
  var KEY_BTN_ID = 'bharat-key-entry';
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
          var t = document.elementFromPoint(x, yy);
          if (!t || !svg.contains(t)) continue;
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
    var need = hasShape && usablePoints() < 40;
    if (!need) { if (btn && btn.parentNode) btn.parentNode.removeChild(btn); return; }
    if (!key) return;
    if (btn && btn.parentNode === key) return;
    if (!btn) {
      btn = document.createElement('button');
      btn.id = KEY_BTN_ID;
      btn.type = 'button';
      btn.className = 'key-sister-link';
      btn.textContent = '印度史地图 ↗';
      btn.setAttribute('aria-label', '打开印度历史地图（同年）');
      btn.addEventListener('click', function (e) { openBharat(e); }, true);
    }
    key.appendChild(btn);
  }
  /* 采样要摸 elementFromPoint，别在 mark() 的风暴里每帧算：合并成 300ms 一次 */
  function scheduleKeyEntry() {
    if (keyTimer) return;
    keyTimer = setTimeout(function () { keyTimer = 0; ensureKeyEntry(); }, 300);
  }

  function mark() {
    var grp = document.getElementById('grp-polities');
    if (!grp) return;
    var nodes = grp.querySelectorAll('.polity-shape, .polity-caption');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var hit = isBharat(el.getAttribute('data-polity-title'));
      if (hit) {
        if (!el.classList.contains(CLS)) {
          el.classList.add(CLS);
          el.setAttribute('role', 'link');
          el.setAttribute('tabindex', '0');
          el.setAttribute('aria-label', (el.getAttribute('data-polity-title') || '印度') + ' · 打开印度历史地图');
          /* 不要设 title：浏览器原生的黑色提示框会一直挂在鼠标下面。 */
          if (el.hasAttribute('title')) el.removeAttribute('title');
        }
      } else if (el.classList.contains(CLS)) {
        el.classList.remove(CLS);
      }
    }
    scheduleKeyEntry();
  }

  function openBharat(e, silent) {
    if (e && !silent) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    window.open(bharatUrl(), '_blank', 'noopener');
  }

  function onClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.' + CLS)) openBharat(e);
  }

  /* app.js 在 pointerdown 时把指针捕获到 <svg> 上，真实点击的 click.target 会变成
     svg 本身而不是那块 path，所以不能只靠 click 判断。这里改用坐标命中：
     pointerdown 记下起点命中的元素，pointerup 时位移仍很小且起点是印度政权，才触发。 */
  var down = null;
  /* 同时按下的指针数：>1 说明是双指缩放/多指操作，这种情况一律不跳站 */
  var activePtr = 0;
  var lastPtrAt = 0;
  var suppressClick = false;
  /* 触屏快速点按标记：这次 click 放行给主站自己的选中/提示，不再拦去跳站 */
  var tapPass = false;

  /* 命中不能用 elementFromPoint：pointerdown 那一下实测会落在 app 的
     <rect id="ocean-bg"> 上（它压在疆域之上），elementsFromPoint 又拿不到 SVG 子元素。
     这里直接做几何判定：把屏幕坐标反算到该元素自己的坐标系，再问 isPointInFill。
     邦国碎、边界窄，1.75px 描边抠不住，给 6px 容差：取 9 个偏移点，任一点命中即算。 */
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

  /* 压在地图上的 HTML 控件（搜索框、按钮、时间轴…）底下也压着印度政权填充，
     纯几何命中会把"点控件"误判成"点印度"，这里先判顶层元素是不是地图 SVG 自己。 */
  function overUI(x, y) {
    var svg = document.getElementById('atlas-svg');
    var el = document.elementFromPoint(x, y);
    if (!svg || !el) return true;
    return !svg.contains(el);
  }

  function hitBharat(x, y) {
    var els = document.querySelectorAll('.' + CLS);
    if (!els.length || overUI(x, y)) return false;
    for (var i = 0; i < els.length; i++) {
      if (pointIn(els[i], x, y)) return true;
    }
    return false;
  }

  function onPointerDown(e) {
    /* 上一次手势结束 3 秒后还没收到 up 的，视为漏掉的指针，计数归零 */
    if (Date.now() - lastPtrAt > 3000) activePtr = 0;
    lastPtrAt = Date.now();
    activePtr++;
    down = { x: e.clientX, y: e.clientY, sp: hitBharat(e.clientX, e.clientY), pid: e.pointerId, type: e.pointerType, t0: Date.now() };
  }

  /* app.js 会把指针捕获到 <svg> 上做拖拽。跳走之前把它交还，
     否则回到这个标签页时光标还「抓」在地图上，鼠标一动就拖图。 */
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

  /* 跳到印度地图后，把残留的黑底悬停提示收起来 */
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
    /* 指针计数先结算再判 down：漏一个 up 会让计数永久 >1，之后触屏点按全被当成多指 */
    var multi = activePtr > 1;
    if (activePtr > 0) activePtr--;
    if (!down) return;
    var dx = Math.abs(e.clientX - down.x);
    var dy = Math.abs(e.clientY - down.y);
    var sp = down.sp && dx < 8 && dy < 8;
    var pid = down.pid;
    var type = down.type || 'mouse';
    var dwell = Date.now() - down.t0;
    down = null;
    /* 触屏一次干净点按就跳（无位移已在 sp 里判过），多指缩放不跳；长按阈值只留作兜底常量 */
    var wantOpen = sp && (type !== 'touch' || !multi);
    if (wantOpen) {
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 400);
      /* 关键：这里绝不能 stopImmediatePropagation。
         app.js 把指针捕获到 <svg>，靠自己的 pointerup 收尾拖拽状态；
         吞掉这个事件会让地图卡在「拖动中」。 */
      openBharat(e, true);
      releasePointer(pid);
      hideHoverTip();
      dropFocus();
    } else if (sp && type === 'touch') {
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
    if (t && t.classList && t.classList.contains(CLS)) openBharat(e);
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
    /* 图例是 app.js 渲染重建的，重建后把入口按钮补回去 */
    var keyEl = document.getElementById('map-key');
    if (keyEl) {
      new MutationObserver(function () { scheduleKeyEntry(); }).observe(keyEl, { childList: true });
    }
    var svg = document.getElementById('atlas-svg');
    if (svg) {
      new MutationObserver(function () { mark(); }).observe(svg, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-polity-title', 'd']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
