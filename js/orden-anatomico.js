/* ============================================================
   Orden anatómico de los pares
   1) De arriba hacia abajo según la altura corporal (vértebra
      relacionada): C1 → C7 → T1 → T12 → L1 → L5 → sacro → cóccix.
   2) En un mismo nivel, se ordena «alrededor» del cuerpo:
      anterior → derecha → posterior → izquierda → central.
   3) Las vértebras se ordenan en secuencia numérica.
   4) El sistema digestivo sigue la secuencia funcional del tubo
      digestivo: boca → faringe → esófago → estómago → duodeno →
      vía biliar/páncreas → yeyuno/íleon → colon → recto/ano.
   5) Orden secundario por Par 2 (misma lógica anatómica y luego
      alfabética).
   Requiere: js/columna-vertebral.js
   ============================================================ */
window.ORDEN_ANATOMICO = (function () {
  var CV = window.COLUMNA_VERTEBRAL;
  var SIN_FLUJO = 500;

  function sinAcentos(s) {
    return String(s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }

  /* Texto sin signos para comparar con las secuencias */
  function plano(s) {
    return sinAcentos(s).replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Altura de la vértebra: C1=1 … T1=8 … L1=20 … S1=25 … Co1=30 */
  function rankVert(par1) {
    var c = CV ? CV.vertebraDe(par1) : '';
    if (!c) return 90;
    var m = String(c).match(/^([CTLS])(\d+)$/);
    if (m) {
      var base = { C: 0, T: 7, L: 19, S: 24 }[m[1]];
      return base + parseInt(m[2], 10);
    }
    var mc = String(c).match(/^Co(\d+)$/);
    if (mc) return 29 + parseInt(mc[1], 10);
    return 90;
  }

  /* Ajuste fino de altura por nombre (superior / media / inferior) */
  function ajusteAltura(par1) {
    var t = sinAcentos(par1);
    if (/(^|[\s(])(superior|sup|alta|alto|cefalic|proximal)/.test(t)) return -0.3;
    if (/(^|[\s(])(inferior|inf|baja|bajo|distal|caudal)/.test(t)) return 0.3;
    return 0;
  }

  /* Posición «alrededor» del cuerpo en un mismo nivel:
     anterior (0) → derecha (1) → posterior (2) → izquierda (3) → central (1.5) */
  function rankLado(par1) {
    var t = sinAcentos(par1);
    var der = /(^|[\s(.])(der|der\.|derecho|derecha|dcho)/.test(t);
    var izq = /(^|[\s(.])(izq|izq\.|izquierdo|izquierda|izdo)/.test(t);
    if (der && izq) return 1.5;
    if (/(^|[\s(])(anterior|frontal|frente)/.test(t)) return 0;
    if (/(^|[\s(])(posterior|dorsal|dorso|espalda|atras)/.test(t)) return 2;
    if (der) return 1;
    if (izq) return 3;
    return 1.5;
  }

  /* Recorrido fisiológico de cada sistema (de arriba hacia abajo / flujo) */
  var FLUJOS = {
    'Digestivo': [
      ['salivar', 'parotida'],
      ['boca', 'labio', 'lengua', 'diente', 'dental', 'encia', 'gingiv', 'paladar'],
      ['faringe', 'garganta', 'amigdala'],
      ['esofago'],
      ['hiato', 'cardias'],
      ['estomago', 'epiplon'],
      ['piloro'],
      ['duodeno'],
      ['higado', 'hepatico', 'vesicula', 'biliar', 'coledoco'],
      ['pancrea', 'peripancreatico', 'cinturon pancreatico'],
      ['ampolla'],
      ['yeyuno'],
      ['ileon'],
      ['intestino delgado', 'intestino medio'],
      ['apendice'],
      ['ciego', 'contraciego'],
      ['valvula ileocecal'],
      ['colon asc'],
      ['colon transv'],
      ['colon desc'],
      ['sigmoides'],
      ['recto'],
      ['ano']
    ],
    'Urinario': [
      ['rinon', 'capsula renal', 'caliz', 'suprarrenal'],
      ['ureter'],
      ['vejiga'],
      ['uretra']
    ],
    'Respiratorio': [
      ['nariz', 'seno', 'faringe', 'laringe'],
      ['traquea', 'carina'],
      ['bronquio'],
      ['pulmon', 'pleura']
    ],
    'Reproductor': [
      ['ovario'],
      ['trompa'],
      ['utero'],
      ['vagina'],
      ['testiculo', 'prostata', 'pene', 'escroto']
    ],
    'Nervioso': [
      ['cerebro', 'corteza', 'hipofisis', 'pineal', 'hipotalamo', 'talamo', 'cerebelo', 'bulbo', 'quiasma', 'poligono', 'amigdala cerebral', 'parietal', 'occipital', 'temporal'],
      ['medula', 'cola de caballo'],
      ['nervio', 'plexo', 'ciatico']
    ],
    'Circulatorio': [
      ['corazon', 'pericardio', 'valvula', 'coronaria', 'aorta', 'cava'],
      ['arteria', 'carotida', 'subclavia', 'vena', 'porta'],
      ['capilar']
    ]
  };

  /* Altura equivalente (escala de vértebras) de cada tramo del recorrido */
  var NIVEL_FLUJO = {
    'Urinario':     [16, 19, 22, 26],
    'Respiratorio': [2, 10, 12, 13],
    'Reproductor':  [21, 22, 23, 25, 26],
    'Nervioso':     [2, 19, 29],
    'Circulatorio': [11, 15, 25]
  };

  function rankFlujo(par1, sistema) {
    var flujos = FLUJOS[sistema];
    if (!flujos) return SIN_FLUJO;
    var t = plano(par1);
    for (var i = 0; i < flujos.length; i++) {
      for (var j = 0; j < flujos[i].length; j++) {
        if (t.indexOf(flujos[i][j]) !== -1) return i;
      }
    }
    return SIN_FLUJO;
  }

  function esDigestivo(sistema) {
    return sinAcentos(sistema).indexOf('digestivo') !== -1;
  }

  /* Clave anatómica [nivel, lado, nombre] */
  function clave(par1, sistema, conFlujo) {
    var flujo = rankFlujo(par1, sistema);
    var vert = rankVert(par1);
    var nivel = vert;
    if (flujo !== SIN_FLUJO) {
      var niveles = NIVEL_FLUJO[sistema];
      if (niveles && niveles[flujo] !== undefined) {
        nivel = niveles[flujo];
      } else if (FLUJOS[sistema]) {
        /* Digestivo: reparte la secuencia entre la boca (2) y el ano (27) */
        var n = FLUJOS[sistema].length;
        nivel = n > 1 ? 2 + flujo * (25 / (n - 1)) : vert;
      }
    }
    return [nivel + ajusteAltura(par1), rankLado(par1), plano(par1)];
  }

  function compararClave(ka, kb) {
    if (ka[0] !== kb[0]) return ka[0] - kb[0];
    if (ka[1] !== kb[1]) return ka[1] - kb[1];
    return ka[2].localeCompare(kb[2], 'es');
  }

  /* Comparador de pares completos (Par 1 + Par 2) */
  function compararPares(aPar1, aPar2, aSistema, bPar1, bPar2, bSistema, conFlujo) {
    var c = compararClave(clave(aPar1, aSistema, conFlujo), clave(bPar1, bSistema, conFlujo));
    if (c) return c;
    var c2 = compararClave(clave(aPar2, aSistema, conFlujo), clave(bPar2, bSistema, conFlujo));
    if (c2) return c2;
    return 0;
  }

  /* Comparador antiguo (solo Par 1), mantenido por compatibilidad */
  function comparar(aPar1, aSistema, bPar1, bSistema, conFlujo) {
    return compararPares(aPar1, '', aSistema, bPar1, '', bSistema, conFlujo);
  }

  function peso(par1, sistema, conFlujo) {
    var k = clave(par1, sistema, conFlujo);
    return k[0] * 10 + k[1];
  }

  return {
    rankVert: rankVert,
    rankFlujo: rankFlujo,
    rankLado: rankLado,
    clave: clave,
    peso: peso,
    comparar: comparar,
    compararPares: compararPares
  };
})();
