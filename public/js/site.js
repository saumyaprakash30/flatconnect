// Mobile menu
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('navPanel');
  toggle.addEventListener('click', function () {
    var open = panel.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a[href^="#"]')) {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
  });
  var solutions = document.querySelector('.nav-solutions');
  document.addEventListener('click', function (e) {
    if (solutions.open && !solutions.contains(e.target)) solutions.open = false;
  });
})();

// Floating "Have a question?" button — opens WhatsApp; × hides it until the page reloads
(function () {
  var fab = document.createElement('div');
  fab.className = 'ask-fab';
  fab.innerHTML =
    '<a class="ask-fab-link" href="https://wa.me/message/QOY6LM55JEPZF1" target="_blank" rel="noopener noreferrer">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4.1-1.1z"/></svg>' +
      '<span>Have a question?<small>Ask us now on WhatsApp</small></span>' +
    '</a>' +
    '<button type="button" class="ask-fab-close" aria-label="Close">&times;</button>';
  fab.querySelector('.ask-fab-link').addEventListener('click', function () {
    if (typeof gtag === 'function') gtag('event', 'conversion_event_contact', { method: 'whatsapp_fab' });
  });
  fab.querySelector('.ask-fab-close').addEventListener('click', function () {
    fab.hidden = true;
  });
  document.body.appendChild(fab);
  // Compact styling only applies at phone width (see site.css)
  function onScroll() { fab.classList.toggle('is-compact', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
