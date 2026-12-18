/* ============================================================
   Ficha de anatomía: imagen (carpeta ubicacion) + datos
   Estructura / Origen-Destino / Función anatómica.
   ============================================================ */
(function () {
  var ANA = {};
  Object.keys(window.ANATOMIA || {}).forEach(function (k) { ANA[plano(k)] = window.ANATOMIA[k]; });

  function plano(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function slug(s) {
    return plano(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function cap(s) {
    s = String(s || '');
    return s.charAt(0).toUpperCase() + s.slice(1);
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
    if (/costilla|hueso|maxilar|malar|palatino|vomer|hioides|escapula/.test(k)) {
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
    return [];
  }

  function imagenDe(p1) {
    var mapa = window.UBICACIONES || {};
    var s = slug(p1);
    if (mapa[s]) return mapa[s];
    var base = s.replace(/-*\(.*$/, '');
    if (mapa[base]) return mapa[base];
    var claves = Object.keys(mapa);
    for (var i = 0; i < claves.length; i++) {
      if (claves[i].length > 3 && s.indexOf(claves[i]) !== -1) return mapa[claves[i]];
    }
    return '';
  }

  var params = new URLSearchParams(location.search);
  var organo = (params.get('p') || params.get('organo') || '').trim();
  if (!organo) {
    document.getElementById('ana-titulo').textContent = 'Ficha de anatomía';
    document.getElementById('ana-vacio').hidden = false;
    document.getElementById('ana-vacio').textContent =
      'Abre esta ficha desde la columna «Anatomía» de las listas.';
    return;
  }

  document.title = organo + ' · Anatomía · El Par Biomagnético';
  document.getElementById('ana-titulo').textContent = cap(organo);

  var img = document.getElementById('ana-img');
  var archivo = imagenDe(organo);
  if (archivo) {
    img.src = '../ubicacion/' + encodeURI(archivo);
    img.alt = 'Anatomía de ' + organo;
    img.hidden = false;
    img.onerror = function () {
      img.hidden = true;
      document.getElementById('ana-pie').textContent =
        'No se encontró la imagen en la carpeta ubicación.';
    };
  } else {
    document.getElementById('ana-pie').textContent =
      'Sin imagen de ubicación para este par.';
  }

  var filas = anatomiaDe(organo);
  var tb = document.getElementById('ana-filas');
  if (!filas.length) {
    document.getElementById('ana-vacio').hidden = false;
    return;
  }

  var ETIQUETAS = { o: 'Origen / Destino', f: 'Función anatómica' };
  filas.forEach(function (x) {
    var tr = document.createElement('tr');
    ['e', 'o', 'f'].forEach(function (k) {
      var td = document.createElement('td');
      td.textContent = x[k] || '';
      if (ETIQUETAS[k]) td.setAttribute('data-k', ETIQUETAS[k]);
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
})();

(function () {
  var volver = document.getElementById('ana-volver');
  if (!volver) return;
  volver.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
})();
