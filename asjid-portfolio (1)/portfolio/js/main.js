(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  // Mobile menu
  var menuBtn = $('menuBtn'), sidebar = $('sidebar');
  function setMenu(open) {
    sidebar.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!sidebar.classList.contains('open')); });
  sidebar.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  // Highlight the current section in the nav
  var links = sidebar.querySelectorAll('nav a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle('active', l.dataset.s === e.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }

  // Show or hide the Playwright feature list
  var more = $('moreBtn'), features = $('features');
  more.addEventListener('click', function () {
    var open = features.hidden;
    features.hidden = !open;
    more.setAttribute('aria-expanded', open);
    more.textContent = open ? 'Hide covered features' : 'Show 14 covered features';
  });

  // CV modal
  var modal = $('cvModal'), cvBtn = $('cvBtn');
  function closeModal() { modal.hidden = true; cvBtn.focus(); }
  cvBtn.addEventListener('click', function () { modal.hidden = false; $('cvClose').focus(); });
  $('cvClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!modal.hidden) closeModal(); setMenu(false); }
  });

  // Contact form: validates, then opens the visitor's email app with the message filled in
  var form = $('form'), msg = $('formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      msg.textContent = 'Please fill in every field with a valid email.';
      return;
    }
    var d = new FormData(form);
    var body = d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')';
    window.location.href = 'mailto:asjidalip@gmail.com?subject=' +
      encodeURIComponent(d.get('subject')) + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Opening your email app. If nothing opens, write to asjidalip@gmail.com.';
    form.reset();
  });
})();
