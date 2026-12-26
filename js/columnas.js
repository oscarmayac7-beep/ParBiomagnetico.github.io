/* ============================================================
   Columnas opcionales de las listas:
   Fuente1 · Fec. alta · Fec. act. · Por qué? · Img
   Se muestran u ocultan desde Configuración.
   ============================================================ */
(function () {
  var BASE = 6; /* # · ✓ · Clasif. · Par 1 · Par 2 · Ubicación */
  var OPC = [
    { k: 'colNombre', c: 'name' },
    { k: 'colZona', c: 'zona' },
    { k: 'colSistema', c: 'sistema' },
    { k: 'colVertebra', c: 'vertebra' },
    { k: 'colFuente1', c: 'fuente' },
    { k: 'colFechaAlta', c: 'f-alta' },
    { k: 'colFechaAct', c: 'f-act' },
    { k: 'colPorQue', c: 'p-que' },
    { k: 'colImg', c: 'img-par' },
    { k: 'colAnatomia', c: 'anat' }
  ];

  var ANA = {};
  Object.keys(window.ANATOMIA || {}).forEach(function (k) { ANA[plano(k)] = window.ANATOMIA[k]; });

  function activa(k) {
    return window.CONFIG ? window.CONFIG.get(k) !== false : true;
  }

  function plano(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function imagen(p1, p2) {
    var mapa = window.IMAGENES_PARES || {};
    var k = plano(p1) + '|' + plano(p2);
    if (mapa[k]) return true;
    if (!plano(p2)) return !!mapa[plano(p1) + '|' + plano(p1)];
    return false;
  }

  function motivoTexto(tr) {
    if (window.RASTREO && window.RASTREO.motivo) {
      var m = window.RASTREO.motivo(tr);
      if (m && m.length) return m.join(' · ');
    }
    return '';
  }

  function compacto(tr) {
    var ms = (window.RASTREO && window.RASTREO.motivo) ? window.RASTREO.motivo(tr) : [];
    var q = ((document.getElementById('q') || {}).value || '').trim();
    var nombre = '', terminos = [], campos = [], orden = '', grupo = '', agrupa = '';

    ms.forEach(function (m) {
      var mm;
      if ((mm = m.match(/^Búsqueda guardada: «(.+?)»/))) {
        nombre = mm[1];
      } else if ((mm = m.match(/^«(.+?)» coincide en: (.+)\.$/))) {
        terminos.push(mm[1]);
        mm[2].split(',').forEach(function (c) {
          c = c.trim();
          if (c && campos.indexOf(c) === -1) campos.push(c);
        });
      } else if ((mm = m.match(/^Sin búsqueda activa:.*«(.+?)»/))) {
        orden = mm[1];
      } else if ((mm = m.match(/^Pertenece al grupo «(.+?)»\.$/))) {
        grupo = mm[1];
      } else if ((mm = m.match(/^Agrupa (.+?) pares con el mismo Par 1 \(«(.+?)»\)/))) {
        agrupa = mm[1] + ' · «' + mm[2] + '»';
      }
    });

    if (q) {
      var lista = terminos.map(function (t) { return '"' + t + '"'; });
      if (!lista.length) lista = ['"' + (nombre || q) + '"'];
      return lista.join(', ');
    }
    return '';

    var partes = [];
    if (orden) partes.push('orden: ' + orden);
    if (grupo) partes.push('grupo: ' + grupo);
    if (agrupa) partes.push('agrupa: ' + agrupa);
    return partes.join(' · ');
  }

  function cap(s) {
    return String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1);
  }

  function anatomiaDe(p1) {
    var k = plano(p1);
    if (!k) return [];
    if (ANA[k]) return ANA[k];
    var b = k.replace(/\s*\([^)]*\)/g, '').trim();
    if (ANA[b]) return ANA[b];
    var m;
    if ((m = k.match(/^dorsal\s+(\d+)/))) {
      return [{ e: 'Vértebra dorsal ' + m[1] + ' (T' + m[1] + ')', o: 'Columna torácica',
                f: 'Soporte, protección medular y movilidad del tronco' }];
    }
    if ((m = k.match(/^cervical\s+(\d+)/))) {
      return [{ e: 'Vértebra cervical ' + m[1] + ' (C' + m[1] + ')', o: 'Columna cervical',
                f: 'Sostiene el cráneo y permite el movimiento del cuello' }];
    }
    if ((m = k.match(/^lumbar\s+(\d+)/))) {
      return [{ e: 'Vértebra lumbar ' + m[1] + ' (L' + m[1] + ')', o: 'Columna lumbar',
                f: 'Soporte de carga y movilidad del tronco' }];
    }
    if (/nervio|plexo|ganglio|vago/.test(k)) {
      return [{ e: cap(p1), o: 'Sistema nervioso', f: 'Conducción de impulsos nerviosos' }];
    }
    if (/arteria|vena|carotida|porta/.test(k)) {
      return [{ e: cap(p1), o: 'Sistema circulatorio', f: 'Transporte de sangre' }];
    }
    if (/musculo|^[a-z]+ (mayor|menor|medio|interno|externo|superior|inferior)$/.test(k)) {
      return [{ e: cap(p1), o: 'Inserción en huesos vecinos', f: 'Contracción y movimiento articular' }];
    }
    if (/costilla|hueso|maxilar|malar|palatino|vomer|hioides|escapula|escapula/.test(k)) {
      return [{ e: cap(p1), o: 'Sistema esquelético', f: 'Soporte y protección' }];
    }
    if (/ligamento|tendon|fascia/.test(k)) {
      return [{ e: cap(p1), o: 'Une estructuras vecinas', f: 'Estabilidad y transmisión de fuerzas' }];
    }
    if (/conducto/.test(k)) {
      return [{ e: cap(p1), o: 'Conducto anatómico', f: 'Transporte de líquidos o secreciones' }];
    }
    if (/glandula|prostata|tiroides|paratiroides|suprarrenal/.test(k)) {
      return [{ e: cap(p1), o: 'Glándula endocrina', f: 'Secreción hormonal' }];
    }
    return [{ e: cap(p1), o: '—', f: 'Estructura anatómica' }];
  }

  function iconoAnatomia() {
    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/>' +
      '<path d="M4 20.5V5.5"/><path d="M8 7h8M8 10.5h5"/></svg>';
  }

  function fichaUrl(p1) {
    return 'anatomia/ficha.html?p=' + encodeURIComponent(String(p1 || '').trim());
  }

  function actualizarAnatomia(tabla) {
    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr:not(.section-row)'), function (tr) {
      var celda = tr.querySelector('td.anat');
      if (!celda || celda.dataset.listo) return;
      var p1 = (tr.dataset && tr.dataset.par1) || '';
      if (!p1) {
        var a = tr.querySelector('td.par-a');
        p1 = a ? a.textContent.trim() : '';
      }
      if (!p1) return;
      celda.dataset.listo = '1';
      var enlace = document.createElement('a');
      enlace.className = 'anat-link';
      enlace.href = fichaUrl(p1);
      enlace.target = '_blank';
      enlace.rel = 'noopener';
      enlace.title = 'Ficha de anatomía de ' + p1;
      enlace.setAttribute('aria-label', 'Ficha de anatomía de ' + p1);
      enlace.innerHTML = iconoAnatomia();
      celda.appendChild(enlace);
    });
  }

  function actualizarPorQue(tabla) {
    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr:not(.section-row)'), function (tr) {
      var celda = tr.querySelector('td.p-que');
      if (!celda) return;
      var txt = compacto(tr);
      if (!txt) txt = tr.dataset.pm || '';
      celda.textContent = txt;
      celda.title = motivoTexto(tr);
    });
  }

  function rellenarImagenes(tabla) {
    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr:not(.section-row)'), function (tr) {
      var celda = tr.querySelector('td.img-par');
      if (!celda) return;
      var a = tr.querySelector('td.par-a');
      var b = tr.querySelector('td.par-b');
      var p1 = (tr.dataset && tr.dataset.par1) || (a ? a.textContent : '');
      var p2 = b ? b.textContent : '';
      celda.textContent = imagen(p1.replace(/[\d\s+]+$/, '').trim(), p2) ? 'Sí' : '';
    });
  }

  function asegurarCeldas(tabla) {
    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr:not(.section-row)'), function (tr) {
      if (tr.querySelector('td.img-par') && tr.querySelector('td.anat') && tr.querySelector('td.ubicacion')) return;
      if (!tr.querySelector('td.f-alta')) {
        var fa = document.createElement('td');
        fa.className = 'f-alta';
        fa.textContent = tr.dataset.fa || '—';
        tr.appendChild(fa);
      }
      if (!tr.querySelector('td.f-act')) {
        var fu = document.createElement('td');
        fu.className = 'f-act';
        fu.textContent = tr.dataset.fu || '—';
        tr.appendChild(fu);
      }
      if (!tr.querySelector('td.img-par')) {
        var img = document.createElement('td');
        img.className = 'img-par';
        tr.appendChild(img);
      }
      if (!tr.querySelector('td.p-que')) {
        var pm = document.createElement('td');
        pm.className = 'p-que';
        pm.textContent = tr.dataset.pm || '';
        tr.appendChild(pm);
      }
      if (!tr.querySelector('td.ubicacion')) {
        var ubica = document.createElement('td');
        ubica.className = 'ubicacion';
        tr.appendChild(ubica);
      }
      if (!tr.querySelector('td.anat')) {
        var anat = document.createElement('td');
        anat.className = 'anat';
        tr.appendChild(anat);
      }
    });
  }

  function aplicar() {
    var tabla = document.querySelector('table');
    if (!tabla) return;

    var visibles = BASE;
    var extra = 0;
    OPC.forEach(function (o) {
      var on = activa(o.k);
      tabla.classList.toggle('oculta-' + o.c, !on);
      if (on) visibles++;
      if (on && o.c !== 'fuente') extra++;
    });

    tabla.classList.toggle('tabla-ancha', extra > 0);
    tabla.classList.toggle('pat-icono', !!(window.CONFIG && window.CONFIG.get('patogenoModo') === 'icono'));

    Array.prototype.forEach.call(tabla.querySelectorAll('tbody tr.section-row'), function (tr) {
      if (tr.cells[0]) tr.cells[0].colSpan = visibles;
    });

    asegurarCeldas(tabla);
    actualizarAnatomia(tabla);
    actualizarPorQue(tabla);
    rellenarImagenes(tabla);
  }

  if (document.body) aplicar();
  else document.addEventListener('DOMContentLoaded', aplicar);

  window.addEventListener('config:cambio', aplicar);

  var pendiente = null;
  function refrescar() {
    if (pendiente) clearTimeout(pendiente);
    pendiente = setTimeout(function () {
      var tabla = document.querySelector('table');
      if (tabla) actualizarPorQue(tabla);
    }, 120);
  }
  document.addEventListener('input', refrescar, true);
  document.addEventListener('change', refrescar, true);

  var tb = document.querySelector('tbody');
  if (tb) new MutationObserver(function () { aplicar(); }).observe(tb, { childList: true });
})();
