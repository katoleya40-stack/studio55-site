/* ===== STUDIO-55 — общий скрипт ===== */
// Бургер-меню
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
if (burger && drawer) {
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
}
// Имя выбранного файла в форме
const fileInput = document.getElementById('f-file');
if (fileInput) {
  fileInput.addEventListener('change', e => {
    const n = document.getElementById('file-name');
    if (n) n.textContent = e.target.files[0] ? e.target.files[0].name : '';
  });
}
// Демо-отправка форм
document.querySelectorAll('form.lead-form').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = f.querySelector('.form-ok');
    if (ok) ok.style.display = 'block';
    f.querySelector('button[type=submit]').disabled = true;
  });
});
// Cookie с запоминанием согласия
const ck = document.getElementById('cookie');
if (ck && !localStorage.getItem('ck55')) ck.style.display = 'block';
const ckOk = document.getElementById('cookie-ok');
if (ckOk) ckOk.addEventListener('click', () => { localStorage.setItem('ck55', '1'); ck.style.display = 'none'; });
// Кнопка «наверх»
const tt = document.getElementById('to-top');
if (tt) {
  window.addEventListener('scroll', () => { tt.style.display = window.scrollY > 600 ? 'block' : 'none'; }, { passive: true });
  tt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}