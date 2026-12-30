// Sprachumschalter für die statischen Seiten: ?lang=en, sonst Browsersprache (de → Deutsch, alles andere → Englisch)
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var lang = q || ((navigator.language || 'de').slice(0, 2) === 'de' ? 'de' : 'en');
  var root = document.documentElement;
  function set(l) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    var b = document.querySelector('.lang');
    if (b) b.textContent = l === 'de' ? 'English' : 'Deutsch';
    var t = root.getAttribute('data-title-' + l);
    if (t) document.title = t;
  }
  set(lang);
  document.addEventListener('click', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('lang')) set(root.getAttribute('data-lang') === 'de' ? 'en' : 'de');
  });
})();
