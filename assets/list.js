// 一覧：条件を変えたらすぐ探し直す。スマホでは条件を畳んでおく。
document.documentElement.classList.add('js');
const form = document.querySelector('[data-autosubmit]');
if (form) {
  form.addEventListener('change', () => form.requestSubmit ? form.requestSubmit() : form.submit());
  const det = form.querySelector('[data-mobile-close]');
  if (det && window.matchMedia('(max-width: 760px)').matches) det.open = false;
}
