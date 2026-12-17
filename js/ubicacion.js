/* ============================================================
   Columna «Ubicación»: icono del órgano (Par 1) que enlaza a la
   imagen de la carpeta /ubicacion.
   ============================================================ */
(function () {
  var CARPETA = 'ubicacion/';

  function plano(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function resolver(slug) {
    var mapa = window.UBICACIONES || null;
    if (mapa) {
      if (mapa[slug]) return mapa[slug];
      var base = slug.replace(/-*\([^)]*\)/g, '');
      if (mapa[base]) return mapa[base];
      var claves = Object.keys(mapa);
      for (var i = 0; i < claves.length; i++) {
        if (claves[i].length > 3 && (slug === claves[i] || slug.indexOf(claves[i]) !== -1)) {
          return mapa[claves[i]];
        }
      }
    }
    return '';
  }

  function icono() {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/>' +
      '<circle cx="12" cy="10" r="2.6"/></svg>';
  }

  /* --- ventana --- */
  var modal = document.createElement('div');
  modal.className = 'ubi-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML =
    '<div class="ubi-caja" role="dialog" aria-modal="true">' +
      '<div class="ubi-cab"><span class="ubi-tit"></span>' +
      '<button type="button" class="ubi-cerrar" aria-label="Cerrar">×</button></div>' +
      '<div class="ubi-img"><img alt="Ubicación del órgano"></div>' +
      '<div class="ubi-pie"></div>' +
    '</div>';
  document.body.appendChild(modal);

  var tit = modal.querySelector('.ubi-tit');
  var img = modal.querySelector('img');
  var pie = modal.querySelector('.ubi-pie');
  var caja = modal.querySelector('.ubi-caja');

  function cerrar() {
    modal.classList.remove('abierto');
    modal.setAttribute('aria-hidden', 'true');
    img.removeAttribute('src');
  }

  function abrir(organo, slug) {
    tit.textContent = 'Ubicación · ' + organo;
    pie.textContent = '';
    img.style.display = '';
    img.alt = 'Ubicación de ' + organo;
    var hallado = resolver(slug);
    var archivo = hallado ? CARPETA + encodeURI(hallado) : CARPETA + slug + '.jpg';
    img.onerror = function () {
      if (img.dataset.intento === '1') {
        img.style.display = 'none';
        pie.textContent = 'Aún no hay imagen de ubicación para «' + organo +
          '». Se espera en: ' + archivo;
        return;
      }
      img.dataset.intento = '1';
      img.src = CARPETA + slug + '.png';
    };
    img.dataset.intento = '0';
    img.src = archivo;
    modal.classList.add('abierto');
    modal.setAttribute('aria-hidden', 'false');
  }

  modal.addEventListener('click', function (e) {
    if (!caja.contains(e.target)) cerrar();
  });
  modal.querySelector('.ubi-cerrar').addEventListener('click', cerrar);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('abierto')) cerrar();
  });

  /* --- rellenar celdas --- */
  function aplicar() {
    var filas = document.querySelectorAll('tbody tr:not(.section-row)');
    Array.prototype.forEach.call(filas, function (tr) {
      var celda = tr.querySelector('td.ubicacion');
      if (!celda || celda.dataset.listo) return;
      var organo = (tr.dataset.par1 || '').trim() ||
        ((tr.querySelector('td.par-a') || {}).textContent || '').trim();
      if (!organo) return;
      celda.dataset.listo = '1';
      var s0 = plano(organo);
      var h0 = resolver(s0);
      var a = document.createElement('a');
      a.className = 'ubi-link';
      a.href = h0 ? CARPETA + encodeURI(h0) : CARPETA + s0 + '.jpg';
      a.target = '_blank';
      a.rel = 'noopener';
      a.title = 'Ver ubicación de ' + organo;
      a.setAttribute('aria-label', 'Ver ubicación de ' + organo);
      a.dataset.organo = organo;
      a.innerHTML = icono();
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        abrir(organo, plano(organo));
      });
      celda.appendChild(a);
    });
  }

  if (document.body) aplicar();
  else document.addEventListener('DOMContentLoaded', aplicar);

  var tb = document.querySelector('tbody');
  if (tb) new MutationObserver(function () { aplicar(); }).observe(tb, { childList: true, subtree: true });

  window.addEventListener('config:cambio', aplicar);
})();
