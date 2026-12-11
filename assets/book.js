// 店のページ：予約の欄の選択を、ページを読み直さずに差し替える（JS が無くても同じ操作で動く）。
document.documentElement.classList.add('js');
function wire(root) {
  const form = root.querySelector('form[data-book]');
  if (!form) return;
  form.addEventListener('submit', async (ev) => {
    const btn = ev.submitter;
    if (!btn) return;
    ev.preventDefault();
    const fd = new FormData(form);
    const p = new URLSearchParams();
    // 押したボタンの値を先に。残りは hidden から
    p.set(btn.name, btn.value);
    for (const [k, v] of fd) if (!p.has(k)) p.set(k, v);
    if (btn.name !== 't' && btn.name !== 'n') p.delete('t');
    const url = `${location.pathname}?${p}`;
    try {
      const res = await fetch(`${url}&partial=book`, { headers: { Accept: 'text/html' } });
      if (!res.ok) throw new Error(res.status);
      const tmp = document.createElement('div');
      tmp.innerHTML = await res.text();
      const next = tmp.querySelector('#book');
      const cur = document.getElementById('book');
      cur.replaceWith(next);
      history.replaceState(null, '', `${url}#book`);
      wire(next.parentNode);
      const label = btn.getAttribute('aria-label');
      const same = (label && next.querySelector(`button[name="${btn.name}"][aria-label="${CSS.escape(label)}"]:not(:disabled)`))
        || next.querySelector(`button[name="${btn.name}"][value="${CSS.escape(btn.value)}"]`) || next.querySelector('.go');
      if (same) same.focus({ preventScroll: true });
      const bar = document.querySelector('.mbar b');
      const pick = next.querySelector('.tgrid button[aria-pressed="true"]');
      if (bar && pick) bar.textContent = pick.textContent;
    } catch {
      location.href = `${url}#book`;
    }
  });
}
wire(document);
