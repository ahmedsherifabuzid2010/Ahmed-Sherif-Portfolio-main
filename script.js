const html = document.documentElement;
const body = document.body;
const langToggle = document.getElementById('langToggle');
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');

function setLanguage(lang) {
  const isEnglish = lang === 'en';
  html.lang = lang;
  html.dir = isEnglish ? 'ltr' : 'rtl';
  body.classList.toggle('en', isEnglish);
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    el.textContent = isEnglish ? el.dataset.en : el.dataset.ar;
  });
  langToggle.textContent = isEnglish ? 'AR' : 'EN';
  localStorage.setItem('portfolio-language', lang);
}
const savedLanguage = localStorage.getItem('portfolio-language') || 'ar';
setLanguage(savedLanguage);
langToggle.addEventListener('click', () => {
  setLanguage(html.lang === 'ar' ? 'en' : 'ar');
});
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
