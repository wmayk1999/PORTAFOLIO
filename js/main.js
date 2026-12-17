// Portafolio de Waldo: selector de estilo, menú móvil y animación de entrada
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // ----- Selector de estilo (se guarda en el navegador) -----
  var buttons = document.querySelectorAll('[data-set-theme]');
  function applyTheme(name) {
    root.dataset.theme = name;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setTheme === name));
    });
    try { localStorage.setItem('tema', name); } catch (e) {}
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.dataset.setTheme); });
  });
  applyTheme(root.dataset.theme || 'oscuro');

  // ----- Menú móvil -----
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ----- Animación de entrada al hacer scroll -----
  var items = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // ----- Galería de capturas por proyecto -----
  document.querySelectorAll('.thumbs').forEach(function (group) {
    var frame = group.closest('.project__frame');
    var main = frame.querySelector('.project__main-img');
    group.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        main.src = btn.dataset.src;
        main.alt = btn.dataset.alt;
        var img = btn.querySelector('img');
        main.width = img.naturalWidth || img.getAttribute('width');
        main.height = img.naturalHeight || img.getAttribute('height');
        group.querySelectorAll('button').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });
  });

  // ----- Año actual en el pie -----
  var y = document.getElementById('anio');
  if (y) y.textContent = new Date().getFullYear();
})();
