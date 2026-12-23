/* Compteur de scans par îlot : anonyme, sans cookie. */
var COMPTEUR_URL = 'https://script.google.com/macros/s/AKfycbxnPasXt2BWoxNRguzfIc9i7ac2HGwGOJtUvZ2ej-_4Uawfe9bStNRzJf2Fg88_uBXp/exec';

(function () {
  var q = new URLSearchParams(location.search);
  var ilot = (q.get('ilot') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);

  window.compter = function (evenement) {
    if (!ilot || !COMPTEUR_URL) return;
    var corps = JSON.stringify({ ilot: ilot, evenement: evenement });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(COMPTEUR_URL, corps)) return;
      fetch(COMPTEUR_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: corps });
    } catch (e) {}
  };
  if (!ilot) return;

  var surEstimation = /estimation(\.html)?$/.test(location.pathname);
  // Actualiser ou revenir en arrière ne recompte pas.
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (!surEstimation && !q.has('r') && (!nav || nav.type === 'navigate')) compter('scan');

  document.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href'), ev = 'autre';
    if (h === 'estimation.html') { a.href = 'estimation.html?ilot=' + ilot; ev = 'estimation'; }
    else if (h === './') { a.href = './?ilot=' + ilot + '&r=1'; return; }
    else if (h.indexOf('tel:') === 0) ev = 'appel';
    a.addEventListener('click', function () { compter(ev); });
  });
})();
