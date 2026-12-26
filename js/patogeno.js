/* ============================================================
   Columna «Patógeno» en modo icono (opcional desde Configuración):
   muestra un icono cuyo toque abre una burbuja con el nombre del
   patógeno y el enlace a su ficha. En modo «nombre» no hace nada.
   El texto se conserva oculto (sr-only) para búsquedas y orden.
   ============================================================ */
(function () {
  var ICONO =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>' +
    '<path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>';

  var pop = null;
  var actual = null;

  function modoIcono() {
    return !!(window.CONFIG && window.CONFIG.get('patogenoModo') === 'icono');
  }

  function cerrar() {
    if (pop) { pop.remove(); pop = null; }
    if (actual) { actual.classList.remove('abierto'); actual = null; }
  }

  function posicionar(btn) {
    if (!pop) return;
    var r = btn.getBoundingClientRect();
    var ancho = pop.offsetWidth || 240;
    var alto = pop.offsetHeight || 60;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - ancho / 2), vw - ancho - 8);
    var top = r.bottom + 8;
    if (top + alto > vh - 8) top = Math.max(8, r.top - alto - 8);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function abrir(btn, nombre, href) {
    cerrar();
    pop = document.createElement('div');
    pop.className = 'pat-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Patógeno: ' + nombre);
    var txt = document.createElement('div');
    txt.className = 'pat-pop-txt';
    txt.textContent = nombre;
    pop.appendChild(txt);
    if (href) {
      var a = document.createElement('a');
      a.className = 'pat-pop-link';
      a.href = href;
      a.textContent = 'Ver ficha';
      pop.appendChild(a);
    }
    document.body.appendChild(pop);
    actual = btn;
    btn.classList.add('abierto');
    posicionar(btn);
  }

  document.addEventListener('click', function (e) {
    if (pop && !pop.contains(e.target) && !(e.target.closest && e.target.closest('.pat-btn'))) {
      cerrar();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrar();
  });
  window.addEventListener('scroll', cerrar, { passive: true, capture: true });
  window.addEventListener('resize', cerrar);
  window.addEventListener('config:cambio', function () { cerrar(); aplicar(); });

  function aplicar() {
    var icono = modoIcono();
    Array.prototype.forEach.call(document.querySelectorAll('td.name'), function (td) {
      if (icono) {
        if (td.dataset.patIcono === '1') return;
        var a = td.querySelector('a');
        var nombre = (td.textContent || '').trim();
        if (!nombre) return;
        var href = a ? a.getAttribute('href') : '';
        td.dataset.patHtml = td.innerHTML;
        td.dataset.patIcono = '1';
        td.textContent = '';

        var oculto = document.createElement('span');
        oculto.className = 'sr-only';
        oculto.textContent = nombre;
        td.appendChild(oculto);

        var btn = document.createElement(href ? 'a' : 'button');
        if (href) btn.href = href;
        else btn.type = 'button';
        btn.className = 'pat-btn';
        btn.title = nombre;
        btn.setAttribute('aria-label', 'Ver patógeno: ' + nombre);
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.innerHTML = ICONO;
        btn.addEventListener('click', function (ev) {
          if (href) ev.preventDefault();
          if (actual === btn) { cerrar(); return; }
          abrir(btn, nombre, href);
        });
        td.appendChild(btn);
      } else {
        if (td.dataset.patIcono !== '1') return;
        td.innerHTML = td.dataset.patHtml || '';
        delete td.dataset.patIcono;
        delete td.dataset.patHtml;
      }
    });
  }

  if (document.body) aplicar();
  else document.addEventListener('DOMContentLoaded', aplicar);

  var tb = document.querySelector('tbody');
  if (tb) new MutationObserver(function () { aplicar(); }).observe(tb, { childList: true, subtree: true });
})();
