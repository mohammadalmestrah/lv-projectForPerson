(function () {
  'use strict';

  const body = document.body;
  const langToggle = document.getElementById('langToggle');
  const pages = document.querySelectorAll('.page');
  const options = document.querySelectorAll('.btn-option');
  const results = document.querySelectorAll('.card-result [data-choice]');

  let currentLang = localStorage.getItem('love-lang') || 'en';
  let currentPage = 1;
  let chosen = null;

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('love-lang', lang);
    body.classList.toggle('rtl', lang === 'ar');
    body.setAttribute('lang', lang);
    document.querySelectorAll('.lang-option').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang') === lang);
    });
    document.querySelectorAll('[data-en][data-ar]').forEach(function (el) {
      el.textContent = el.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en') || '';
    });
  }

  function goToPage(num) {
    currentPage = num;
    pages.forEach(function (page) {
      page.classList.toggle('active', parseInt(page.getAttribute('data-page'), 10) === num);
    });
    if (num === 4 && chosen) {
      results.forEach(function (r) {
        r.hidden = r.getAttribute('data-choice') !== chosen;
      });
    }
  }

  langToggle.addEventListener('click', function (e) {
    var t = e.target.closest('.lang-option');
    if (t) {
      var lang = t.getAttribute('data-lang');
      if (lang) setLang(lang);
    }
  });

  document.querySelectorAll('[data-action="next"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      goToPage(currentPage + 1);
    });
  });

  options.forEach(function (btn) {
    btn.addEventListener('click', function () {
      chosen = btn.getAttribute('data-choice');
      goToPage(4);
    });
  });

  setLang(currentLang);
  goToPage(1);
})();
