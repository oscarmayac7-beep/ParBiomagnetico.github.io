/* ============================================================
   Zoom de las listas: 70 % – 160 % en pasos de 10 %.
   Se guarda en el dispositivo y se aplica a la tabla.
   ============================================================ */
(function () {
  var CLAVE = 'zoom-parbiomag';
  var MIN = 70, MAX = 160, PASO = 10;
  var z = parseInt(localStorage.getItem(CLAVE) || '100', 10);
  if (isNaN(z)) z = 100;
  z = Math.min(MAX, Math.max(MIN, z));

  function contenedor() {
    return document.querySelector('.table-wrap') || document.querySelector('table');
  }

  function aplicar() {
    var c = contenedor();
    if (c) {
      c.style.zoom = String(z / 100);
      c.classList.toggle('zoom-scroll', z > 100);
    }
    var nivel = document.getElementById('zoomNivel');
    if (nivel) nivel.textContent = z + '%';
    try { localStorage.setItem(CLAVE, String(z)); } catch (e) {}
  }

  function fijar(v) {
    z = Math.min(MAX, Math.max(MIN, v));
    aplicar();
  }

  function montar() {
    if (document.getElementById('zoomMas')) return;
    var toolbar = document.querySelector('.toolbar');
    if (!toolbar) {
      toolbar = document.querySelector('.sort-wrap');
      if (toolbar) toolbar = toolbar.parentNode;
    }
    if (!toolbar) return;

    var caja = document.createElement('div');
    caja.className = 'zoom-ctrl';
    caja.innerHTML =
      '<button type="button" class="zoom-btn" id="zoomMenos" title="Alejar" aria-label="Alejar">−</button>' +
      '<button type="button" class="zoom-nivel" id="zoomReset" title="Restablecer zoom (100 %)">' +
      '<span id="zoomNivel">100%</span></button>' +
      '<button type="button" class="zoom-btn" id="zoomMas" title="Acercar" aria-label="Acercar">+</button>';
    toolbar.appendChild(caja);

    document.getElementById('zoomMenos').addEventListener('click', function () { fijar(z - PASO); });
    document.getElementById('zoomMas').addEventListener('click', function () { fijar(z + PASO); });
    document.getElementById('zoomReset').addEventListener('click', function () { fijar(100); });

    document.addEventListener('keydown', function (ev) {
      if (!(ev.ctrlKey || ev.metaKey)) return;
      if (ev.key === '+' || ev.key === '=') { ev.preventDefault(); fijar(z + PASO); }
      if (ev.key === '-' || ev.key === '_') { ev.preventDefault(); fijar(z - PASO); }
      if (ev.key === '0') { ev.preventDefault(); fijar(100); }
    });

    aplicar();
  }

  if (document.body) montar();
  else document.addEventListener('DOMContentLoaded', montar);
})();
