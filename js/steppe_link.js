/* 北亚草原 → 长生天 · 草原历史地图（https://jk150531.github.io/tengri-steppe-atlas/）
 * 行为：hover 出现阴影 + 手型光标；点击草原 / 中亚 / 罗斯边疆政权 → 跳到草原地图同一时期。
 * 年份映射：本站年份 clamp 到草原地图的 -700 — 1925（太早取初年，太晚取末年）。
 * 独立文件，不改 app.js；渲染由 MutationObserver 跟随每帧重建。
 * 与 japan_link.js 同构：pointerdown/up 坐标命中判定，规避 app.js 指针捕获。
 */
(function () {
  'use strict';
  window.__steppeLinkLoaded = (window.__steppeLinkLoaded || 0) + 1;

  var STEPPE_BASE = 'https://jk150531.github.io/tengri-steppe-atlas/';
  var MIN_YEAR = -700;
  var MAX_YEAR = 1925;
  var CLS = 'is-steppe-link';
  var NS = 'http://www.w3.org/2000/svg';
  /* 触屏防误触：手指在草原政权上按住不足这个时长就算普通点按，不跳站；
     鼠标 / 触控笔不受此限，点按即跳。 */
  var TOUCH_MIN_HOLD_MS = 350;

  /* 精确标题白名单：主站快照里实际出现过的草原 / 中亚 / 罗斯边疆政权 */
  var STEPPE_TITLES = new Set([
    /* 北亚草原 · 森林诸部 */
    '丁零诸部', '北亚林中诸部', '北亚诸部', '室韦', '突吕不室韦部', '通古斯诸部', '骨利干',
    /* 匈奴系 */
    '匈奴', '北匈奴', '南匈奴（内附）', '西域诸国（役属北匈奴）',
    /* 鲜卑 · 柔然 · 吐谷浑 */
    '鲜卑', '柔然', '悦般', '吐谷浑', '吐谷浑（唐册封诺曷钵）',
    /* 突厥 · 回鹘 · 黠戛斯 */
    '突厥', '东突厥', '西突厥', '回鹘', '甘州回鹘', '高昌回鹘', '归义军 · 甘州回鹘', '黠戛斯',
    /* 乌孙 · 月氏 · 塞种 · 斯基泰 */
    '乌孙', '月氏', '塞种诸国', '斯基泰',
    /* 契丹 · 辽 · 西辽 · 女真 · 东北部族 */
    '契丹', '辽', '西辽', '女真诸部', '完颜部', '铁骊部', '五国部',
    '乌古迪烈部', '乌隈于厥部', '涅剌部',
    /* 蒙古系 */
    '蒙古诸部', '蒙古诸部 · 东察合台', '蒙古诸部（鞑靼 · 瓦剌） · 东察合台', '大蒙古国',
    '北元', '北元（鞑靼 · 瓦剌）', '察哈尔', '准噶尔汗国', '青海蒙古', '喀尔喀蒙古 · 准噶尔',
    '外蒙古（自治/苏控）', '蒙古人民共和国',
    /* 中亚 · 草原汗国 */
    '哈萨克汗国', '哈萨克 · 浩罕', '金帐汗国', '白帐汗国', '察合台汗国', '伊利汗国',
    '伊利汗国故地（札剌亦儿等）', '帖木儿诸王国', '诺盖汗国', '西伯利亚汗国',
    '巴什基尔', '彼尔姆诸部', '布哈拉汗国', '希瓦汗国', '可萨汗国', '佩切涅格汗国',
    '葛逻禄', '汪古部', '基马克—钦察', '钦察', '乌古斯', '喀喇汗王朝', '花剌子模', '塞尔柱帝国',
    /* 党项 · 西夏 · 薛延陀 */
    '党项（定难军）', '西夏', '漠北羁縻府州（薛延陀）',
    /* 俄罗斯 · 近代边疆 */
    '莫斯科大公国', '俄罗斯', '俄罗斯帝国', '沙皇俄国', '俄国', '伊犁（沙俄侵占）',
    /* 西域诸邦 */
    '龟兹 · 西域诸国', '高昌 · 西域诸国', '西域诸国'
  ]);

  /* 兜底正则：白名单没列全、但明显是草原 / 中亚政权的标题（先过排除表） */
  var STEPPE_RE = /(蒙古|回鹘|契丹|突厥|柔然|鲜卑|匈奴|黠戛斯|乌孙|月氏|斯基泰|塞种|悦般|吐谷浑|室韦|骨利干|通古斯|女真|完颜|铁骊|五国部|钦察|乌古斯|喀喇汗|花剌子模|塞尔柱|哈萨克|准噶尔|喀尔喀|瓦剌|鞑靼|金帐|白帐|察合台|伊利汗|帖木儿|诺盖|西伯利亚|巴什基尔|彼尔姆|莫斯科大公|俄罗斯|沙俄|沙皇|俄国|可萨|佩切涅格|葛逻禄|汪古|党项|西夏|薛延陀|漠北|青海蒙古|外蒙古|察哈尔|乌古迪烈|乌隈|涅剌)/;
  var EXCLUDE_RE = /(辽东|辽阳|辽宁|辽州|辽西|公孙氏|燕（公孙|安息|吐蕃|青藏|大食|岛夷|泰人|孟—高棉|黔中|渤海|哈萨克斯坦|息州|新罗|百济|高丽|朝鲜|高句丽|日本)/;

  function isSteppe(title) {
    if (!title) return false;
    if (EXCLUDE_RE.test(title)) return false;
    if (STEPPE_TITLES.has(title)) return true;
    return STEPPE_RE.test(title);
  }

  function currentYear() {
    var app = window.atlasApp;
    if (app && typeof app.year === 'number' && isFinite(app.year)) return app.year;
    var m = /[?&]year=(-?\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : MIN_YEAR;
  }

  function steppeUrl() {
    var y = currentYear();
    y = Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(y)));
    return STEPPE_BASE + '#y=' + y;
  }

  function mark() {
    var grp = document.getElementById('grp-polities');
    if (!grp) return;
    var nodes = grp.querySelectorAll('.polity-shape, .polity-caption');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var hit = isSteppe(el.getAttribute('data-polity-title'));
      if (hit) {
        if (!el.classList.contains(CLS)) {
          el.classList.add(CLS);
          el.setAttribute('role', 'link');
          el.setAttribute('tabindex', '0');
          el.setAttribute('aria-label', (el.getAttribute('data-polity-title') || '草原') + ' · 打开草原历史地图');
          /* 不要设 title：浏览器原生的黑色提示框会一直挂在鼠标下面。 */
          if (el.hasAttribute('title')) el.removeAttribute('title');
        }
      } else if (el.classList.contains(CLS)) {
        el.classList.remove(CLS);
      }
    }
  }

  function openSteppe(e, silent) {
    if (e && !silent) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    window.open(steppeUrl(), '_blank', 'noopener');
  }

  function onClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.' + CLS)) openSteppe(e);
  }

  /* app.js 在 pointerdown 时把指针捕获到 <svg> 上，真实点击的 click.target 会变成
     svg 本身而不是那块 path，所以不能只靠 click 判断。这里改用坐标命中：
     pointerdown 记下起点命中的元素，pointerup 时位移仍很小且起点是草原政权，才触发。 */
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
     草原边界细，1.75px 描边抠不住，给 6px 容差：取 9 个偏移点，任一点命中即算。 */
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

  /* 页面上的 HTML 控件（顶部搜索框、图层按钮、时间轴、右侧面板…）压在 <svg> 上面，
     这些位置底下往往正好压着草原政权的填充，纯几何命中会把"点搜索框"误判成"点政权"，
     于是一点搜索框就跳去草原站。这里先问顶层元素归属：不是地图 SVG 内部的元素，
     就认为点在界面控件上，不做政权命中。 */
  function overUI(x, y) {
    var svg = document.getElementById('atlas-svg');
    var el = document.elementFromPoint(x, y);
    if (!svg || !el) return true;
    return !svg.contains(el);
  }

  function hitSteppe(x, y) {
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
    down = { x: e.clientX, y: e.clientY, sp: hitSteppe(e.clientX, e.clientY), pid: e.pointerId, type: e.pointerType, t0: Date.now() };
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

  /* 跳到草原地图后，把残留的黑底悬停提示收起来 */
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
      openSteppe(e, true);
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
    if (t && t.classList && t.classList.contains(CLS)) openSteppe(e);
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
