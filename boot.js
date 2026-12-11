// 入口：Service Worker を入れてから読み直す
(async () => {
  const msg = document.getElementById('boot-msg');
  if (!('serviceWorker' in navigator)) { msg.textContent = 'このブラウザでは試作を動かせません。新しい Chrome・Edge・Safari・Firefox で開いてください。'; return; }
  try {
    await navigator.serviceWorker.register('/yoru-portal-test/sw.js', { scope: '/yoru-portal-test/' });
    await navigator.serviceWorker.ready;
    if (navigator.serviceWorker.controller) location.reload();
    else navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  } catch (e) { msg.textContent = '読み込みに失敗しました。ページを読み直してください。'; console.error(e); }
})();
