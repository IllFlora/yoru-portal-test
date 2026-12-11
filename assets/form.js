// フォーム：誤りの所へ移る、条件で欄を出し入れ、写真の名前、1人の目安の計算。
document.documentElement.classList.add('js');
const focusBox = document.querySelector('[data-focus]');
if (focusBox) focusBox.focus();
const form = document.querySelector('[data-shop-form]');
if (form) {
  const show = () => {
    form.querySelectorAll('[data-show-if]').forEach((el) => {
      const [k, v] = el.dataset.showIf.split('=');
      const cur = form.querySelector(`input[name="${k}"]:checked`);
      el.hidden = !(cur && cur.value === v);
    });
  };
  const num = (n) => { const el = form.elements[n]; const v = el ? Number(String(el.value).replace(/[,，円%分]/g, '')) : 0; return Number.isFinite(v) ? Math.max(0, Math.round(v)) : 0; };
  const est = () => {
    const out = form.querySelector('[data-est]');
    const m = form.querySelector('input[name="model"]:checked');
    if (!out || !m) return;
    let base, label;
    if (m.value === 'set') { base = num('set_yen') + (form.elements.nomihodai.checked ? 0 : num('drink_yen')); label = `1人・${num('set_min')}分`; }
    else if (m.value === 'charge') { base = num('charge_yen') + num('drink_yen') * 2; label = '1人・2杯'; }
    else { base = num('drink_yen') * 2; label = '1人・2杯'; }
    const svc = Math.round(base * num('service_pct') / 100);
    const tax = form.querySelector('input[name="tax"]:checked')?.value === 'excl' ? Math.round((base + svc) * 0.1) : 0;
    const total = base + svc + tax;
    out.textContent = '';
    out.append('1人の目安 ');
    const b = document.createElement('b'); b.className = 'num'; b.textContent = total.toLocaleString('ja-JP');
    out.append(b, `円（${label}）`);
  };
  form.addEventListener('change', (e) => {
    show(); est();
    if (e.target.type === 'file') {
      const name = e.target.closest('.file')?.querySelector('[data-file-name]');
      if (name) name.textContent = e.target.files[0] ? e.target.files[0].name : '';
    }
  });
  form.addEventListener('input', est);
  show();
}
