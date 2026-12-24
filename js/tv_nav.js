/**
 * 安卓电视 / 遥控器方向键导航（D-pad navigation）
 *
 * 安卓电视浏览器的遥控器按键会以 keydown 呈现为 ArrowUp / ArrowDown / ArrowLeft / ArrowRight
 * 和 Enter（确认键）；没有指针、没有悬停，浏览器默认的 Tab 顺序在这张满是浮层的地图上基本没用。
 * 这个文件只做三件事：
 *   1. 第一次收到方向键时把页面标记成 TV 模式（html.is-tv），CSS 里据此放大焦点框与字号；
 *   2. 用几何空间导航在页面里移动焦点（上下左右找最近的可见可聚焦元素），并把它滚进视野；
 *   3. 确认键在没有原生可点击行为时手动派发 click，让卡片、图例、舞台条目都能用得起来。
 * 不依赖任何控制器内部状态，因此放在最外层独立执行。
 */
(function () {
  'use strict';
  if (window.__ATLAS_TV_NAV__) return;
  window.__ATLAS_TV_NAV__ = true;

  // 本地预览 / 电脑上试电视效果：地址加 ?tv=1 直接进 TV 模式
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tv') === '1' || window.location.hash === '#tv') {
      document.documentElement.classList.add('is-tv');
    }
  } catch (err) { /* 老浏览器忽略 */ }

  const FOCUS_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
    '.tv-focusable',
  ].join(',');

  const SCROLLABLE_SELECTOR = '.panel-body, .panel, .drawer-body, .search-results-list, .theater-list, [data-tv-scroll]';

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) return false;
    if (rect.bottom < -40 || rect.top > window.innerHeight + 40) return false;
    return true;
  }

  function focusables() {
    const list = Array.prototype.slice.call(document.querySelectorAll(FOCUS_SELECTOR));
    return list.filter(isVisible);
  }

  function center(rect) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  // 方向权重：主要看前进方向的位移，垂直偏移与对齐程度作为次要评分
  function score(from, to, dir) {
    const f = center(from.getBoundingClientRect());
    const t = center(to.getBoundingClientRect());
    const dx = t.x - f.x;
    const dy = t.y - f.y;
    let primary = 0;
    let cross = 0;
    if (dir === 'up') { primary = -dy; cross = Math.abs(dx); }
    else if (dir === 'down') { primary = dy; cross = Math.abs(dx); }
    else if (dir === 'left') { primary = -dx; cross = Math.abs(dy); }
    else { primary = dx; cross = Math.abs(dy); }
    if (primary <= 4) return Infinity;
    return primary + cross * 1.6;
  }

  function pickNext(current, dir) {
    const all = focusables().filter((el) => el !== current);
    let best = null;
    let bestScore = Infinity;
    for (const el of all) {
      const s = score(current, el, dir);
      if (s < bestScore) { bestScore = s; best = el; }
    }
    return best;
  }

  function revealFocus(el) {
    try {
      el.focus({ preventScroll: true });
    } catch (err) {
      el.focus();
    }
    const rect = el.getBoundingClientRect();
    const margin = 56;
    if (rect.top < margin || rect.bottom > window.innerHeight - margin) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    // 面板内部滚动：焦点在列表里时让外层容器跟着走
    let parent = el.parentElement;
    while (parent && parent !== document.body) {
      if (parent.matches && parent.matches(SCROLLABLE_SELECTOR)) {
        const prect = parent.getBoundingClientRect();
        if (rect.top < prect.top + 24) parent.scrollTop -= prect.top + 24 - rect.top;
        else if (rect.bottom > prect.bottom - 24) parent.scrollTop += rect.bottom - prect.bottom + 24;
        break;
      }
      parent = parent.parentElement;
    }
  }

  function fallbackStart(dir) {
    const all = focusables();
    if (!all.length) return null;
    if (dir === 'up' || dir === 'left') return all[all.length - 1];
    return all[0];
  }

  function isTextField(el) {
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  }

  function enterResultsFrom(el, dir) {
    const list = document.getElementById('map-search-results');
    if (!list || list.classList.contains('is-hidden')) return false;
    const items = Array.prototype.slice.call(list.querySelectorAll('li')).filter(isVisible);
    if (!items.length) return false;
    revealFocus(dir === 'up' ? items[items.length - 1] : items[0]);
    return true;
  }

  function markTvMode() {
    if (document.documentElement.classList.contains('is-tv')) return;
    document.documentElement.classList.add('is-tv');
  }

  // 本地调试用：?hud=1 在左下角显示当前焦点与最后按下的键，方便确认遥控器链路是否通
  let hud = null;
  let hudKey = null;
  function initHud() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('hud') !== '1') return;
    } catch (err) { return; }
    hud = document.createElement('div');
    hud.id = 'tv-debug-hud';
    hud.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:rgba(20,18,16,.86);color:#f4ead2;font:14px/1.5 monospace;padding:8px 12px;border-radius:8px;pointer-events:none;max-width:60vw;white-space:pre-wrap';
    hudKey = document.createElement('div');
    hudKey.textContent = '按键：—';
    hud.appendChild(hudKey);
    const hudFocus = document.createElement('div');
    hudFocus.id = 'tv-debug-focus';
    hudFocus.textContent = '焦点：无';
    hud.appendChild(hudFocus);
    document.body.appendChild(hud);
    document.addEventListener('focusin', () => updateHudFocus());
  }
  function updateHudFocus() {
    if (!hud) return;
    const el = document.activeElement;
    const box = document.getElementById('tv-debug-focus');
    if (!box) return;
    if (!el || el === document.body) { box.textContent = '焦点：无'; return; }
    let label = el.getAttribute('aria-label') || el.getAttribute('title') || (el.textContent || '').trim().slice(0, 40);
    box.textContent = '焦点：' + (label || el.tagName.toLowerCase());
  }

  // 搜索结果是动态生成的 li，没有 tabindex，补上才能被空间导航选中
  function tagResultItems(root) {
    const items = root.querySelectorAll ? root.querySelectorAll('#map-search-results li') : [];
    for (const li of items) {
      if (!li.hasAttribute('tabindex')) li.setAttribute('tabindex', '0');
    }
  }

  function startObserver() {
    initHud();
    tagResultItems(document);
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        for (const node of r.addedNodes) {
          if (node.nodeType === 1) tagResultItems(node.parentNode || document);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('keydown', (event) => {
    const key = event.key;
    const dir = key === 'ArrowUp' ? 'up' : key === 'ArrowDown' ? 'down' : key === 'ArrowLeft' ? 'left' : key === 'ArrowRight' ? 'right' : null;
    if (!dir) return;
    markTvMode();
    if (hudKey) hudKey.textContent = '按键：' + key;

    const active = document.activeElement;
    // 文本输入里左右键要留给光标；上下键在搜索框里才是“进入结果列表”
    if (isTextField(active)) {
      if (dir === 'left' || dir === 'right') return;
      if (active.id === 'inp-map-search' && enterResultsFrom(active, dir)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
    }

    const current = active && active !== document.body ? active : null;
    const next = current ? pickNext(current, dir) : fallbackStart(dir);
    if (next) {
      revealFocus(next);
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // 没有邻居：如果焦点在可滚动容器里，就把容器滚一段
    if (current) {
      let parent = current.parentElement;
      while (parent && parent !== document.body) {
        if (parent.matches && parent.matches(SCROLLABLE_SELECTOR) && parent.scrollHeight > parent.clientHeight) {
          parent.scrollTop += dir === 'up' ? -parent.clientHeight * 0.7 : parent.clientHeight * 0.7;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        parent = parent.parentElement;
      }
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const active = document.activeElement;
    if (!active || active === document.body) return;
    const isNative = active.tagName === 'BUTTON' || (active.tagName === 'A' && active.getAttribute('href'));
    if (isNative) return; // 原生可点击元素浏览器会自己处理
    if (isTextField(active)) return; // 输入框回车交给搜索自身逻辑
    markTvMode();
    active.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
  }, false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();
