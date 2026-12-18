/* ============================================================
   Restaura la posición de la lista al volver de una ficha
   (anatomía o imagen de ubicación): guarda el desplazamiento
   vertical de la página y el horizontal de la tabla.
   ============================================================ */
(function () {
  var CLAVE = 'pos-lista:' + location.pathname + location.search;
  var restaurado = false;
  var pendiente = null;

  function hayFilas() {
    return document.querySelectorAll('tbody tr:not(.section-row)').length > 0;
  }

  function guardar() {
    try {
      var wrap = document.querySelector('.table-wrap');
      localStorage.setItem(CLAVE, JSON.stringify({
        y: window.scrollY || document.documentElement.scrollTop || 0,
        x: wrap ? wrap.scrollLeft : 0
      }));
    } catch (e) {}
  }

  function restaurar() {
    if (restaurado || !hayFilas()) return;
    var datos = null;
    try { datos = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (e) {}
    restaurado = true;
    if (!datos) return;
    var wrap = document.querySelector('.table-wrap');
    if (wrap && datos.x) wrap.scrollLeft = datos.x;
    if (datos.y) window.scrollTo(0, datos.y);
  }

  function programar() {
    [150, 400, 900].forEach(function (t) { setTimeout(restaurar, t); });
  }

  window.addEventListener('scroll', function () {
    clearTimeout(pendiente);
    pendiente = setTimeout(guardar, 150);
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (a && a.closest('td.anat, td.ubicacion')) guardar();
  }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) guardar();
  });
  window.addEventListener('pagehide', guardar);
  window.addEventListener('pageshow', function () {
    restaurado = false;
    setTimeout(programar, 60);
  });

  if (document.readyState === 'complete') programar();
  else window.addEventListener('load', programar);

  /* La tabla se construye al cargar: reintentar cuando aparezcan filas */
  var ob = new MutationObserver(function () {
    if (hayFilas()) setTimeout(restaurar, 50);
  });
  var tb = document.querySelector('tbody');
  if (tb) ob.observe(tb, { childList: true });
})();
