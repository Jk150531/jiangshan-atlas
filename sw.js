/* 江山时序 · PWA service worker
 *
 * 作用：只提供"可安装"资质（Chromium / Edge 安卓判定 WebAPK 时要求页面有注册的
 *      service worker 且带 fetch 事件处理器），不做任何离线缓存。
 *
 * 为什么不缓存：站点靠 index.html 里的"版本哨兵"比对 version.json 做强制刷新，
 *      一旦 SW 用 cache-first 截走 HTML/JS，用户会卡在旧版本且无法自愈。
 *      所以这里对 fetch 有意留空 —— 不调用 respondWith，请求完全走网络，
 *      行为与未安装时一致。
 */

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
  /* 空处理器：存在即满足安装条件，但不接管任何请求 */
});
