// Schermafbeeldingen groter openen
document.querySelectorAll('img.shot').forEach(function (img) {
  img.title = 'Tik of klik om groter te bekijken';
  img.addEventListener('click', function () { window.open(img.src, '_blank'); });
});

// Kopieerknoppen
document.querySelectorAll('[data-copy]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var text = btn.previousElementSibling.textContent;
    var done = function () {
      btn.textContent = 'Gekopieerd';
      setTimeout(function () { btn.textContent = 'Kopieer'; }, 2000);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });
});

// Een gedeelde link naar #skillnaam opent die tegel
function openUitHash() {
  var id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  var el = document.getElementById(id);
  if (el && el.tagName === 'DETAILS') {
    el.open = true;
    el.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', openUitHash);
openUitHash();

// Een tegel die opengaat, houdt de link bij (om te delen); een video stopt als de tegel dichtgaat
document.querySelectorAll('details.card').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (d.open) {
      history.replaceState(null, '', '#' + d.id);
    } else {
      d.querySelectorAll('video').forEach(function (v) { v.pause(); });
      if (location.hash === '#' + d.id) history.replaceState(null, '', location.pathname);
    }
  });
});
