/* Avviso di lingua: sulle pagine italiane, se il browser e' impostato in inglese o francese,
   suggerisce la versione equivalente. Non reindirizza mai e non usa cookie. */
(function () {
  try {
    if (document.documentElement.lang !== 'it') return;
    var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    var prima = String(prefs[0] || '').toLowerCase().slice(0, 2);
    if (prima !== 'en' && prima !== 'fr') return;
    var link = document.querySelector('.lingue a[hreflang="' + prima + '"]');
    if (!link) return;
    try { if (sessionStorage.getItem('avviso-lingua')) return; } catch (e) {}
    var testi = {
      en: { msg: 'This page is also available in English.', cta: 'Read it in English', chiudi: 'Close' },
      fr: { msg: 'Cette page est aussi disponible en français.', cta: 'Lire en français', chiudi: 'Fermer' }
    }[prima];
    var barra = document.createElement('div');
    barra.className = 'avviso-lingua';
    barra.lang = prima;
    barra.setAttribute('role', 'note');
    var p = document.createElement('p');
    p.appendChild(document.createTextNode(testi.msg + ' '));
    var a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.hreflang = prima;
    a.textContent = testi.cta;
    p.appendChild(a);
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', testi.chiudi);
    b.textContent = '×';
    b.addEventListener('click', function () {
      try { sessionStorage.setItem('avviso-lingua', '1'); } catch (e) {}
      barra.remove();
    });
    barra.appendChild(p);
    barra.appendChild(b);
    var testata = document.querySelector('header.testata');
    if (testata) testata.parentNode.insertBefore(barra, testata);
    else document.body.insertBefore(barra, document.body.firstChild);
  } catch (e) {}
})();
