/* remira-header  Menü öffnen/schließen am Handy. Mehrere Instanzen: jede für sich. */
(function () {
  document.querySelectorAll('[data-remira-header]').forEach(function (hdr) {
    var btn = hdr.querySelector('.remira-header__burger');
    if (!btn || btn.__remira) return; btn.__remira = true;
    var label = btn.querySelector('.remira-sr'), openText = label ? label.textContent : '';
    function set(on) {
      hdr.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (label) label.textContent = on ? (btn.getAttribute('data-label-close') || openText) : openText;
      document.documentElement.style.overflow = on ? 'hidden' : '';
    }
    btn.addEventListener('click', function () { set(!hdr.classList.contains('is-open')); });
    hdr.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('is-open')) { set(false); btn.focus(); } });
    hdr.querySelectorAll('.remira-header__nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    window.matchMedia('(min-width: 1140px)').addEventListener('change', function (m) { if (m.matches) set(false); });
  });
})();
