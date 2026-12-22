/* ============================================================
   Anatomía por órgano (Par 1)
   Estructura · Origen / Destino · Función anatómica
   ============================================================ */
window.ANATOMIA = {
  "hígado": [
    { e: "Vena porta hepática", o: "Unión de las venas esplénica y mesentérica superior", f: "Aporta ~75% del flujo sanguíneo; lleva sangre rica en nutrientes absorbidos del tubo digestivo" },
    { e: "Arteria hepática propia", o: "Rama del tronco celíaco", f: "Aporta ~25% del flujo; suministra sangre oxigenada al tejido hepático" },
    { e: "Venas hepáticas (suprahepáticas)", o: "Drenan directamente en la vena cava inferior", f: "Retornan la sangre ya filtrada hacia la circulación sistémica" },
    { e: "Conductos hepáticos (derecho e izquierdo)", o: "Se unen para formar el conducto hepático común", f: "Transportan la bilis producida por los hepatocitos hacia la vesícula biliar y el duodeno" }
  ],
  "timo": [
    { e: "Timo", o: "Órgano linfoide primario bilobulado situado en el mediastino anterior y superior, justo detrás del manubrio del esternón y delante de los grandes vasos cardíacos. Es grande en niños y se atrofia progresivamente (reemplazado por grasa) en la edad adulta.", f: "Es esencial para la maduración y educación de los linfocitos T (células T), pilares de la inmunidad celular adaptativa que permiten al cuerpo defenderse de virus y tumores sin atacar sus propios tejidos." },
    { e: "Importancia clínica", o: "Timoma y miastenia gravis: Tumores o hiperplasia del timo se asocian frecuentemente con trastornos autoinmunes como la miastenia gravis (debilidad muscular fluctuante).", f: "—" }
  ],
  "hipófisis": [
    { e: "Hipófisis (glándula pituitaria)", o: "Glándula del tamaño de un guisante en la silla turca del esfenoides", f: "Conectada al hipotálamo por el infundíbulo" },
    { e: "Lóbulos", o: "Adenohipófisis (anterior) y neurohipófisis (posterior, almacena oxitocina y ADH)", f: "Glándula maestra del sistema endocrino" },
    { e: "Funciones", o: "Regula crecimiento, función tiroidea, respuesta suprarrenal, reproducción y lactancia", f: "Homeostasis hormonal del organismo" },
    { e: "Importancia clínica", o: "Adenomas, déficits hormonales y diabetes insípida", f: "Efecto de masa sobre el quiasma óptico" }
  ],
  "pineal": [
    { e: "Glándula pineal (epífisis)", o: "Glándula impar en la línea media del epitálamo, techo del tercer ventrículo, entre los colículos", f: "Pinealocitos; se calcifica con la edad" },
    { e: "Funciones", o: "Sintetiza y secreta melatonina, sobre todo en la oscuridad", f: "Sincroniza el ritmo circadiano (sueño-vigilia)" },
    { e: "Importancia clínica", o: "Trastornos del sueño y jet lag; tumores pineales (pinealomas)", f: "El crecimiento tumoral puede obstruir el acueducto y causar hidrocefalia" }
  ],
  "colon (transv.)": [
    { e: "Colon transverso", o: "Porción más larga y móvil del intestino grueso, de la flexura hepática a la esplénica; suspendido por el mesocolon transverso", f: "Curva variable hacia el ombligo o suprapúbico" },
    { e: "Funciones", o: "Reabsorción de agua y sales minerales; movimientos haustrales y peristálticos", f: "Transición entre el territorio mesentérico superior e inferior" },
    { e: "Importancia clínica", o: "Vólvulo del colon transverso; relación con la transcavidad de los epiplones", f: "Colecciones pancreáticas pueden extenderse a la bolsa omental" }
  ],
  "píloro": [
    { e: "Región pilórica", o: "Porción distal del estómago, en la línea media o a la derecha, a la altura de L1", f: "Conecta el estómago con la primera porción del duodeno" },
    { e: "Antro y canal pilórico", o: "Antro ancho → canal estrecho de 2-3 cm", f: "Conduce el quimo hacia el orificio pilórico" },
    { e: "Esfínter pilórico", o: "Engrosamiento de la capa circular del músculo liso gástrico alrededor del orificio", f: "Esfínter anatómico verdadero: regula el vaciamiento gástrico" },
    { e: "Funciones principales", o: "Apertura intermitente; filtro de partículas mayores a 2 mm", f: "Vaciamiento controlado del quimo, trituración de fragmentos grandes y prevención del reflujo duodenogástrico" },
    { e: "Importancia clínica", o: "Estenosis pilórica hipertrófica, úlcera péptica pilórica, gastroparesia o espasmo", f: "La obstrucción o falta de relajación retrasa el vaciado del estómago" }
  ],
  "riñón": [
    { e: "Riñón", o: "Retroperitoneal a ambos lados de la columna (T12-L3); el derecho más bajo por el hígado", f: "Filtra la sangre y produce la orina" },
    { e: "Estructura", o: "Corteza (glomérulos y túbulos), médula (pirámides y papilas), seno e hilio renal", f: "La nefrona es la unidad funcional (≈1 millón por riñón)" },
    { e: "Funciones", o: "Excreción de urea, creatinina y fármacos; regulación del equilibrio hidrosalino, la presión arterial, la eritropoyetina y la vitamina D", f: "Homeostasis del medio interno" }
  ],
  "estómago": [
    { e: "Cardias y fondo gástrico", o: "Esófago abdominal → fundus bajo el diafragma", f: "Entrada del alimento; el fundus acumula gases de la digestión" },
    { e: "Cuerpo y curvaturas gástricas", o: "Región central; curvatura menor (epiplón menor) y curvatura mayor (epiplón mayor)", f: "Mezcla mecánica y secreción de jugo gástrico" },
    { e: "Porción pilórica y píloro", o: "Antro y canal pilórico → duodeno", f: "Esfínter muscular que regula el vaciamiento del quimo" },
    { e: "Capas de la pared gástrica", o: "Mucosa, submucosa, muscular externa (3 capas) y serosa", f: "Secreción ácida (HCl, pepsinógeno, factor intrínseco), moco protector y trituración del alimento" },
    { e: "Funciones principales", o: "Capacidad de 1 a 1.5 litros; pH 1.5-3.5", f: "Almacenamiento temporal, digestión mecánica y química, defensa antimicrobiana y absorción de vitamina B12" }
  ],
  "colon (desc.)": [
    { e: "Colon descendente", o: "Segmento vertical desde la flexura esplénica hasta el sigmoide, por el flanco izquierdo", f: "Retroperitoneal secundario, fijado por la fascia de Toldt izquierda" },
    { e: "Funciones", o: "Reabsorción de agua y electrolitos; compactación de las heces", f: "Da consistencia semisólida antes de pasar al sigmoide" },
    { e: "Importancia clínica", o: "Diverticulosis y diverticulitis; estenosis o cáncer colorrectal izquierdo", f: "Menor calibre y heces más sólidas favorecen la obstrucción temprana" }
  ],
  "corazón": [
    { e: "Corazón", o: "Órgano muscular hueco, cónico y del tamaño aproximado de un puño, situado en el mediastino medio, ligeramente desplazado hacia la izquierda detrás del esternón. Posee cuatro cavidades: dos aurículas (superiores) y dos ventrículos (inferiores).", f: "Actúa como una doble bomba muscular incansable que impulsa sangre desoxigenada hacia los pulmones (circulación pulmonar) y sangre oxigenada hacia todo el cuerpo (circulación sistémica)." },
    { e: "Importancia clínica", o: "Enfermedad cardiovascular: Insuficiencia cardíaca, arritmias, valvulopatías e infarto agudo de miocardio constituyen la principal causa de morbimortalidad a nivel mundial.", f: "—" }
  ],
  "occipital": [
    { e: "Occipital", o: "Hueso occipital: Hueso impar y simétrico que forma la parte posterior e inferior del cráneo (nuca) y rodea el foramen magno (por donde sale la médula espinal). Lóbulo occipital: El más pequeño y posterior de los cuatro lóbulos cerebrales,…", f: "El hueso brinda protección rígida a la fosa posterior y sirve de anclaje a los músculos cervicales posteriores; el lóbulo occipital es el centro principal del procesamiento visual consciente." },
    { e: "Importancia clínica", o: "Traumatismos occipitales y migraña con aura: Un golpe en la nuca puede generar contusiones por contragolpe en los lóbulos frontales; las alteraciones eléctricas en el lóbulo occipital suelen manifestarse como destellos o zigzags luminosos (*aura visual*).", f: "—" }
  ],
  "páncreas": [
    { e: "Páncreas (glándula mixta)", o: "Retroperitoneal (salvo la cola), a la altura de L1-L2, del duodeno al bazo", f: "Secreción exocrina (enzimas y bicarbonato) y endocrina (insulina, glucagón)" },
    { e: "Porciones", o: "Cabeza con proceso unciforme, cuello, cuerpo y cola", f: "La cola es intraperitoneal y móvil, dentro del ligamento esplenorrenal" },
    { e: "Conductos", o: "Wirsung → ampolla de Vater (papila mayor); Santorini → papila menor", f: "Transportan el jugo pancreático al duodeno" },
    { e: "Importancia clínica", o: "Pancreatitis aguda y crónica, cáncer de páncreas, diabetes", f: "La autodigestión y la obstrucción ductal causan inflamación y dolor" }
  ],
  "apéndice": [
    { e: "Apéndice vermiforme", o: "Divertículo tubular ciego de 6-10 cm, nace de la pared posteromedial del ciego", f: "Tiene su propio mesoapéndice con la arteria apendicular" },
    { e: "Funciones", o: "Órgano linfoide asociado al intestino (GALT): maduración de linfocitos B e IgA secretora", f: "Reservorio de microbiota intestinal beneficiosa" },
    { e: "Importancia clínica", o: "Apendicitis aguda; variabilidad posicional (retrocecal, pélvica, subcecal, retroileal)", f: "Es la urgencia quirúrgica abdominal más frecuente" }
  ],
  "duodeno": [
    { e: "Duodeno (4 porciones)", o: "1.ª bulbo (5 cm), 2.ª descendente (7-10 cm), 3.ª horizontal (6-8 cm) y 4.ª ascendente (5 cm)", f: "Primera porción del intestino delgado; recibe bilis y jugo pancreático" },
    { e: "Desembocadura biliar y pancreática", o: "Colédoco y conducto pancreático en la papila duodenal mayor de la 2.ª porción", f: "Neutraliza el quimo ácido y emulsiona las grasas" },
    { e: "Funciones", o: "Bicarbonato pancreático, moco alcalino, enzimas y bilis", f: "Digestión química intensiva y absorción de hierro y calcio" }
  ],
  "bulbo": [
    { e: "Bulbo", o: "Porción más inferior y caudal del tronco encefálico, situada en la fosa craneal posterior justo encima del foramen magno. Se continúa hacia arriba con el puente (protuberancia) y hacia abajo con la médula espinal.", f: "Regula funciones autónomas vitales para la supervivencia: ritmo respiratorio, frecuencia cardíaca, presión arterial y reflejos protectores (tos, estornudo, deglución y vómito)." },
    { e: "Importancia clínica", o: "Vulnerabilidad vital: Lesiones graves, compresión por herniación o infartos bulbares comprometen de inmediato la respiración y la estabilidad cardiovascular, constituyendo emergencias médicas críticas.", f: "—" }
  ],
  "cabeza de páncreas": [
    { e: "Cabeza del páncreas", o: "Porción derecha, encajada en el marco duodenal; retroperitoneal, a la altura de L2", f: "Recolecta el jugo pancreático antes de su salida al intestino" },
    { e: "Proceso unciforme", o: "Prolongación medial e inferior que pasa por detrás de los vasos mesentéricos superiores", f: "Referencia anatómica de la cabeza pancreática" },
    { e: "Conductos que la atraviesan", o: "Colédoco distal, conducto pancreático principal (Wirsung) y accesorio (Santorini)", f: "Convergencia ductal hacia la ampolla hepatopancreática" },
    { e: "Importancia clínica", o: "Cáncer de cabeza de páncreas (60-70 % de los adenocarcinomas), pancreatitis del surco, cirugía de Whipple", f: "Comprime la vía biliar y produce ictericia obstructiva indolora" }
  ],
  "mastoides": [
    { e: "Mastoides", o: "Prominencia ósea cónica de la porción mastoidea del hueso temporal, palpable inmediatamente por detrás y debajo del pabellón auricular. Contiene cavidades llenas de aire denominadas celdillas mastoideas, comunicadas con el oído medio.", f: "Actúa como sitio de inserción para músculos potentes del cuello (especialmente el esternocleidomastoideo) y contribuye a equilibrar la presión aérea del oído medio." },
    { e: "Importancia clínica", o: "Mastoiditis: Complicación de una otitis media no tratada en la que la infección se extiende a las celdillas mastoideas, provocando dolor, enrojecimiento y protrusión de la oreja hacia adelante.", f: "—" }
  ],
  "parietal": [
    { e: "Lóbulo parietal", o: "Región superoposterior del hemisferio, detrás de la cisura de Rolando y encima de la de Silvio", f: "Giro poscentral y lobulillos parietales superior e inferior" },
    { e: "Funciones", o: "Sensibilidad somática consciente (tacto, temperatura, dolor, presión, propiocepción)", f: "Orientación espacial, esquema corporal, coordinación visomotora y cálculo" },
    { e: "Importancia clínica", o: "Síndrome de heminegligencia (parietal derecho)", f: "Síndrome de Gerstmann (parietal izquierdo): agrafia, acalculia, agnosia digital" }
  ],
  "bazo": [
    { e: "Bazo", o: "Hipocondrio izquierdo, bajo el diafragma, costillas 9.ª a 11.ª, detrás del estómago", f: "Órgano linfoide secundario más grande del cuerpo" },
    { e: "Caras y medios de fijación", o: "Cara diafragmática y cara visceral con el hilio esplénico; ligamentos gastroesplénico y esplenorrenal", f: "Relación directa con la cola del páncreas" },
    { e: "Estructura y funciones", o: "Pulpa blanca (linfocitos T y B) y pulpa roja (sinusoides y macrófagos)", f: "Filtra la sangre, destruye hematíes viejos y participa en la inmunidad" }
  ],
  "vesícula": [
    { e: "Vesícula biliar", o: "Cuello → conducto cístico → colédoco", f: "Almacena y concentra la bilis; su obstrucción causa colecistitis y cólico biliar" },
    { e: "Cuello de la vesícula", o: "Continúa en el conducto cístico", f: "Punto de salida de la bilis hacia la vía biliar" }
  ],
  "muñeca": [
    { e: "Muñeca", o: "Región articular distal que une el antebrazo (radio y cúbito) con la mano a través de dos hileras de 8 huesos carpianos (escafoides, semilunar, piramidal, pisiforme, trapecio, trapezoide, grande y ganchoso).", f: "Permite los movimientos de flexión, extensión, desviación radial y cubital, orientando la mano para agarrar y manipular objetos con precisión." },
    { e: "Importancia clínica", o: "Fractura de Colles y síndrome del túnel carpiano: Caídas con la mano extendida suelen fracturar el radio distal o el escafoides; la compresión del nervio mediano en la cara anterior causa hormigueo y debilidad en la mano.", f: "—" }
  ],
  "oído": [
    { e: "Oído", o: "Órgano sensorial par alojado en el hueso temporal (en su porción petrosa), dividido en tres compartimentos: oído externo (oreja y conducto auditivo), oído medio (tímpano, martillo, yunque y estribo) y oído interno (cóclea y sistema vestibular).", f: "Responsable de dos sentidos esenciales: la audición (captación, amplificación y transducción del sonido en impulsos nerviosos) y el equilibrio (detección de posición y aceleración cefálica)." },
    { e: "Importancia clínica", o: "Otitis, hipoacusia y vértigo: Infecciones, daño neurosensorial por ruido o trastornos vestibulares (como vértigo posicional paroxístico benigno) alteran la audición o generan mareo e inestabilidad.", f: "—" }
  ],
  "vejiga": [
    { e: "Vejiga", o: "Órgano muscular hueco y elástico (músculo *detrusor*) situado en la parte anterior de la pelvis menor, detrás de la sínfisis del pubis.", f: "Almacena la orina que llega continuamente por los uréteres (capacidad habitual de 300 a 500 ml) y se contrae de forma coordinada para vaciarla a través de la uretra." },
    { e: "Importancia clínica", o: "Cistitis e incontinencia: Las infecciones urinarias bajas inflaman sus paredes provocando ardor al orinar y urgencia miccional frecuente.", f: "—" }
  ],
  "cola de páncreas": [
    { e: "Cola del páncreas", o: "Extremo izquierdo, intraperitoneal y móvil, en el hipocondrio izquierdo (T12-L1)", f: "Única porción móvil del páncreas, envuelta por el ligamento esplenorrenal" },
    { e: "Relaciones vasculares", o: "Arteria y vena esplénica, que entran y salen del bazo", f: "Contacto directo con el hilio esplénico" },
    { e: "Función endocrina predominante", o: "Mayor densidad de islotes de Langerhans: insulina (beta), glucagón (alfa) y somatostatina (delta)", f: "Regulación de la glucosa en sangre" },
    { e: "Importancia clínica", o: "Lesión en esplenectomía, tumores neuroendocrinos y pseudoquistes hacia el bazo", f: "Puede lesionarse al extirpar el bazo" }
  ],
  "colon (asc.)": [
    { e: "Colon ascendente", o: "Segmento vertical desde el ciego (fosa ilíaca derecha) hasta la flexura hepática, por el flanco derecho", f: "Retroperitoneal secundario, fijado por la fascia de Toldt" },
    { e: "Funciones", o: "Absorción de agua y electrolitos; microbiota intestinal; mezcla y propulsión lenta", f: "Transforma el contenido líquido del ciego en heces semisólidas" },
    { e: "Importancia clínica", o: "Colitis y trastornos del tránsito; cáncer de colon derecho", f: "Los tumores del colon derecho suelen detectarse tarde y con anemia" }
  ],
  "lengua": [
    { e: "Lengua", o: "Órgano muscular impar, móvil y altamente vascularizado situado en el suelo de la cavidad oral. Se compone de músculos intrínsecos y extrínsecos, y su dorso está cubierto por papilas gustativas.", f: "Percibe los sabores básicos (gusto), mezcla el alimento con la saliva formando el bolo alimenticio, impulsa la deglución y es indispensable para la articulación del lenguaje." },
    { e: "Importancia clínica", o: "Glositis, úlceras y desviación hipoglosa: Cambios de color o textura reflejan carencias nutricionales (hierro, vitamina B12); si al sacarla se desvía hacia un lado, sugiere lesión del nervio hipogloso (XII par).", f: "—" }
  ],
  "nervio inguinal": [
    { e: "Nervio inguinal", o: "Nervios mixtos originados en la raíz espinal L1 del plexo lumbar que atraviesan la pared abdominal baja y el conducto inguinal para emerger sobre la ingle y los genitales externos.", f: "Proporcionan sensibilidad cutánea a la ingle, la parte interna alta del muslo, el pubis y el escroto o labios mayores, e inervan fibras inferiores de los músculos abdominales." },
    { e: "Importancia clínica", o: "Neuralgia inguinal: Puede ocurrir por compresión muscular o atrapamiento cicatricial tras una cirugía de hernia inguinal, causando ardor o dolor punzante en la ingle.", f: "—" }
  ],
  "ombligo": [
    { e: "Cicatriz umbilical", o: "Resto del cordón umbilical", f: "Punto de referencia abdominal; cicatriz fibrosa" }
  ],
  "plexo cervical": [
    { e: "Plexo cervical", o: "Red nerviosa formada por la unión de las ramas anteriores de los nervios espinales C1 a C4, situada profundamente en la parte lateral del cuello, por debajo del músculo esternocleidomastoideo.", f: "Inerva sensitivamente la piel del cuello, parte posterior del cráneo y hombro; motoramente inerva músculos profundos del cuello y origina el nervio frénico (C3–C5), vital para contraer el diafragma y respirar." },
    { e: "Importancia clínica", o: "Bloqueo del plexo cervical: Utilizado en anestesia regional para cirugías de cuello (como endarterectomía carotídea) sin necesidad de anestesia general.", f: "—" }
  ],
  "sacro": [
    { e: "Sacro", o: "Hueso grande, triangular y en forma de cuña situado en la base de la columna vertebral, entre L5 (arriba) y el cóccix (abajo), encajado entre ambos huesos ilíacos de la pelvis (articulaciones sacroilíacas).…", f: "Transmite y distribuye el peso del tronco desde la columna hacia la pelvis y las piernas, y forma la pared posterior protectora de la cavidad pélvica." },
    { e: "Importancia clínica", o: "Sacroileítis: Inflamación de la articulación sacroilíaca que causa dolor profundo en el glúteo y espalda baja, muy común en espondilitis anquilosante o sobrecarga pélvica.", f: "—" }
  ],
  "temporal (izq.)": [
    { e: "Temporal (izq.)", o: "Región lateral izquierda del cráneo y del hemisferio cerebral izquierdo, situada por debajo de la cisura de Silvio izquierda. En la mayoría de las personas aloja el área de Wernicke.", f: "Predomina en la comprensión del lenguaje hablado y escrito, el procesamiento semántico, la memoria verbal y el reconocimiento auditivo de palabras." },
    { e: "Importancia clínica", o: "Afasia de Wernicke: Lesiones vasculares o tumorales en el lóbulo temporal izquierdo provocan un habla fluida pero carente de sentido, acompañada de gran dificultad para comprender lo que otros dicen.", f: "—" }
  ],
  "cardias": [
    { e: "Cardias (unión esofagogástrica)", o: "Esófago abdominal → estómago; a la altura de T11, bajo el diafragma", f: "Puerta de entrada al estómago: regula el paso coordinado del bolo alimenticio" },
    { e: "Esfínter esofágico inferior (fisiológico)", o: "Fibras del cardias reforzadas por el diafragma", f: "Barrera antirreflujo: permanece contraído en reposo y evita el retorno del ácido gástrico" },
    { e: "Glándulas cardiales", o: "Mucosa de la unión esofagogástrica", f: "Producen moco rico en bicarbonato que lubrica el paso y protege la zona del ácido" },
    { e: "Importancia clínica", o: "Reflujo gastroesofágico (ERGE), hernia hiatal y acalasia", f: "El fallo del mecanismo antirreflujo produce pirosis, esofagitis o dificultad para el paso del alimento" }
  ],
  "esófago": [
    { e: "Esófago (tubo muscular)", o: "Faringe → cardias del estómago", f: "Conduce el bolo alimenticio por peristalsis" },
    { e: "Porción torácica y porción abdominal", o: "Mediastino posterior → atraviesa el hiato diafragmático (porción abdominal de 2-3 cm)", f: "Tramo de tránsito entre el tórax y el estómago" },
    { e: "Estrechamientos cricoideo, aórtico-bronquial y diafragmático", o: "A ~15 cm, ~25 cm y ~40 cm de la arcada dentaria", f: "Puntos donde se enclavan cuerpos extraños y donde se estrecha una estenosis" },
    { e: "Capa externa adventicia", o: "Único tramo del tubo digestivo sin serosa", f: "Por carecer de serosa, las anastomosis esofágicas cicatrizan peor" }
  ],
  "lóbulo post. hígado": [
    { e: "Lóbulo hepático posterior", o: "Cara posterior del hígado", f: "Participa en el drenaje venoso y la función hepática" }
  ],
  "mediastino": [
    { e: "Mediastino", o: "Compartimento anatómico central de la cavidad torácica situado entre ambos pulmones (sacos pleurales), delimitado por el esternón delante, la columna torácica detrás, el cuello arriba y el diafragma abajo.", f: "Aloja y protege el corazón, el pericardio, los grandes vasos (aorta, cava), la tráquea, el esófago, el timo, el conducto torácico y nervios vitales (vagos y frénicos)." },
    { e: "Importancia clínica", o: "Masas mediastínicas y mediastinitis: Tumores, quistes o infecciones profundas en este espacio central pueden comprimir rápidamente la tráquea, el esófago o los grandes vasos.", f: "—" }
  ],
  "pleura": [
    { e: "Pleura", o: "Membrana serosa delgada y continua de doble capa que recubre los pulmones: la pleura visceral (adherida al pulmón) y la pleura parietal (adherida a la pared torácica y diafragma), separadas por el espacio pleural.", f: "Contiene una mínima cantidad de líquido pleural que permite el deslizamiento suave y casi sin fricción de los pulmones durante cada respiración." },
    { e: "Importancia clínica", o: "Derrame pleural, pleuritis y neumotórax: La entrada de aire (neumotórax) o acumulación de líquido (derrame) colapsa parcial o totalmente el pulmón produciendo falta de aire y dolor punzante.", f: "—" }
  ],
  "tiroides": [
    { e: "Tiroides", o: "Glándula endocrina con forma de mariposa, situada en la parte anterior e inferior del cuello por delante y a los lados de la tráquea (debajo del cartílago tiroides). Consta de dos lóbulos unidos por un istmo central.", f: "Produce las hormonas tiroxina (T4) y triyodotironina (T3), que regulan el metabolismo basal, la energía, la temperatura corporal, el ritmo cardíaco y el desarrollo cerebral; también secreta calcitonina." },
    { e: "Importancia clínica", o: "Hipotiroidismo, hipertiroidismo y bocio: Alteraciones hormonales frecuentes que modifican el peso, la energía y la frecuencia cardíaca; el aumento de tamaño glandular (bocio o nódulos) requiere evaluación por ultrasonido.", f: "—" }
  ],
  "útero": [
    { e: "Útero", o: "Órgano muscular hueco con forma de pera invertida situado en el centro de la pelvis menor, entre la vejiga (adelante) y el recto (atrás). Se divide en fondo, cuerpo y cuello uterino (cérvix).", f: "Su capa interna (endometrio) se renueva mensualmente (menstruación) y está diseñada para albergar, nutrir y proteger el desarrollo del feto durante el embarazo, contrayéndose con fuerza durante el parto." },
    { e: "Importancia clínica", o: "Miomas, endometriosis y cáncer cervicouterino: El control ginecológico regular (Papanicolaou) es fundamental para la prevención y detección temprana.", f: "—" }
  ],
  "válvula iliocecal": [
    { e: "Válvula ileocecal", o: "Unión entre el íleon terminal y el ciego (fosa ilíaca derecha), con dos labios mucosos", f: "Regula el vaciamiento del quimo del íleon al ciego" },
    { e: "Funciones", o: "Vaciamiento gradual y controlado; impide el reflujo de contenido bacteriano y fecal al íleon", f: "Permite la absorción de nutrientes y sales biliares" },
    { e: "Importancia clínica", o: "Sobrecrecimiento bacteriano (SIBO); invaginación ileocecal; enfermedad de Crohn", f: "Su incompetencia favorece el paso de bacterias colónicas al íleon" }
  ],
  "ano": [
    { e: "Ano", o: "Abertura terminal del tubo digestivo situada en la parte posterior del periné, entre ambos glúteos, rodeada por los músculos esfínter anal interno (involuntario) y esfínter anal externo (voluntario).", f: "Controla la continencia fecal y permite la evacuación voluntaria de las heces al relajarse durante la defecación." },
    { e: "Importancia clínica", o: "Hemorroides, fisuras y fístulas: Patologías muy frecuentes relacionadas con esfuerzo defecatorio, estreñimiento crónico o infecciones de las glándulas anales.", f: "—" }
  ],
  "clítoris": [
    { e: "Clítoris", o: "Órgano eréctil femenino altamente inervado situado en la parte anterior y superior de la vulva, justo debajo de la sínfisis del pubis. Aunque solo su glande es visible externamente,…", f: "Su única función fisiológica conocida es la excitación y el placer sexual femenino, al concentrar miles de terminaciones nerviosas sensitivas." },
    { e: "Importancia clínica", o: "Sensibilidad y traumatismos: Zona extremadamente sensible a la irritación, infecciones locales o traumatismos pélvicos; su anatomía interna es fundamental en cirugías ginecológicas y reconstructivas.", f: "—" }
  ],
  "hiato esofágico": [
    { e: "Hiato esofágico", o: "Diafragma posterior a la altura de T10, por delante del hiato aórtico", f: "Comunica el tórax y el abdomen para el paso del esófago" },
    { e: "Estructuras que lo atraviesan", o: "Esófago, troncos vagales anterior y posterior, ramas esofágicas de los vasos gástricos izquierdos y vasos linfáticos", f: "Paso del tubo digestivo y de la inervación parasimpática" },
    { e: "Ligamento frenoesofágico (membrana de Laimer)", o: "Une el esófago a los bordes del hiato", f: "Permite el deslizamiento vertical en la deglución y la respiración, e impide que el estómago ascienda" },
    { e: "Pinza diafragmática", o: "Pilar derecho del diafragma alrededor del esófago distal", f: "Refuerza la barrera antirreflujo junto con el cardias" },
    { e: "Importancia clínica", o: "Hernia hiatal (deslizamiento tipo I y paraesofágica tipo II) y ERGE", f: "El ascenso de la unión gastroesofágica favorece el reflujo ácido" }
  ],
  "nervio vago": [
    { e: "Nervio vago", o: "Nervio craneal mixto más largo y extenso del cuerpo; nace en el bulbo raquídeo, desciende por ambos lados del cuello dentro de la vaina carotídea y continúa hacia el tórax y el abdomen.", f: "Principal nervio del sistema nervioso parasimpático: disminuye la frecuencia cardíaca, estimula la digestión y secreción glandular, controla la movilidad de la laringe/faringe (voz y deglución) y recoge sensibilidad visceral de órganos torácicos y abdominales." },
    { e: "Importancia clínica", o: "Síncope vasovagal y disfonía: Su hiperestimulación provoca caída brusca de la frecuencia cardíaca y presión arterial (desmayo); su lesión en cirugía tiroidea o cervical puede causar ronquera por parálisis de cuerda vocal.", f: "—" }
  ],
  "pómulo": [
    { e: "Pómulo", o: "Prominencia facial lateral y superior de la mejilla, situada por debajo y afuera del ojo, formada por el hueso cigomático (malar) y cubierta por piel, grasa malar y músculos faciales.", f: "Define el contorno y proyección del tercio medio facial, protege la órbita ocular lateral e inferior y absorbe impactos laterales." },
    { e: "Importancia clínica", o: "Traumatismos faciales: Zona expuesta a contusiones y fracturas que pueden generar hematomas periorbitarios («ojo morado») o asimetría facial.", f: "—" }
  ],
  "pulmón": [
    { e: "Pulmón", o: "Órgano respiratorio par, esponjoso y elástico situado dentro de la cavidad torácica a cada lado del mediastino. El pulmón derecho tiene tres lóbulos y el izquierdo dos lóbulos (para dar espacio al corazón).", f: "Realiza el intercambio gaseoso (hematosis) en los alvéolos: capta oxígeno (O2) del aire hacia la sangre y elimina dióxido de carbono (CO2) desde la sangre hacia el exterior." },
    { e: "Importancia clínica", o: "Neumonía, asma y EPOC: Infecciones o inflamaciones crónicas reducen la capacidad de ventilación e intercambio de oxígeno provocando tos, disnea y fatiga.", f: "—" }
  ],
  "suprarrenal": [
    { e: "Glándula suprarrenal (adrenal)", o: "Retroperitoneal, T11-T12, sobre el polo superior renal, dentro de la fascia de Gerota", f: "Órgano endocrino par" },
    { e: "Corteza suprarrenal", o: "Zonas glomerular, fascicular y reticular", f: "Aldosterona (sodio y presión), cortisol (glucosa e inflamación) y andrógenos" },
    { e: "Médula suprarrenal", o: "Células cromafines (ganglio simpático modificado)", f: "Adrenalina y noradrenalina para la respuesta al estrés" }
  ],
  "temporal": [
    { e: "Temporal", o: "Hueso temporal: Hueso par irregular ubicado en la parte inferior y lateral del cráneo, que aloja el oído medio e interno y forma la articulación temporomandibular.…", f: "El lóbulo temporal procesa la audición, la comprensión del lenguaje (área de Wernicke, habitualmente en el lado izquierdo), la memoria (hipocampo) y las emociones (amígdala)." },
    { e: "Importancia clínica", o: "Fracturas de peñasco y epilepsia temporal: Los traumatismos del hueso temporal pueden provocar parálisis facial o salida de líquido cefalorraquídeo por el oído; las lesiones del lóbulo temporal son causa frecuente de crisis epilépticas focales.", f: "—" }
  ],
  "uretra": [
    { e: "Uretra", o: "Conducto muscular membranoso que lleva la orina desde el cuello de la vejiga hasta el exterior del cuerpo. En la mujer es corta (unos 4 cm); en el hombre es mucho más larga (unos 18–20 cm) porque atraviesa la próstata y el pene.", f: "Permite la expulsión controlada de la orina en ambos sexos y, en el hombre, también sirve de vía de salida para el semen." },
    { e: "Importancia clínica", o: "Infecciones urinarias (cistitis/uretritis): Por ser más corta en la mujer, facilita el ascenso de bacterias hacia la vejiga; en el hombre, puede sufrir estrecheces (*estenosis uretral*).", f: "—" }
  ],
  "vagina": [
    { e: "Vagina", o: "Canal fibromuscular elástico y distensible (de 8 a 10 cm) situado entre la vejiga/uretra (adelante) y el recto (atrás), extendiéndose desde la vulva hasta el cuello del útero.", f: "Sirve como vía de salida del flujo menstrual, órgano receptor durante la relación sexual y canal natural del parto. Posee una microbiota protectora (lactobacilos) que mantiene un pH ácido." },
    { e: "Importancia clínica", o: "Infecciones vaginales (vaginitis): El desequilibrio de su flora normal favorece infecciones por hongos (candidiasis) o bacterias (vaginosis).", f: "—" }
  ],
  "atlas": [
    { e: "Atlas", o: "Primera vértebra cervical, situada inmediatamente debajo del cráneo. Tiene forma de anillo óseo (carece de cuerpo vertebral y de apófisis espinosa) y se articula arriba con los cóndilos del hueso occipital y abajo con el axis (C2).", f: "Sostiene directamente el peso del cráneo («como el titán Atlas») y permite el movimiento de flexión y extensión de la cabeza (asentir / decir «sí»)." },
    { e: "Importancia clínica", o: "Subluxación y fractura de Jefferson: Traumatismos axiales en la coronilla pueden fracturar este anillo; su desplazamiento compromete gravemente la médula cervical alta y el bulbo raquídeo.", f: "—" }
  ],
  "cóccix": [
    { e: "Cóccix", o: "Pequeño hueso triangular situado en el extremo más inferior de la columna vertebral, justo por debajo del sacro, formado por la fusión de 3 a 5 vértebras coccígeas rudimentarias.", f: "Sirve como punto de anclaje para ligamentos y músculos del suelo pélvico (elevador del ano, glúteo mayor) y soporta parte del peso corporal al estar sentado." },
    { e: "Importancia clínica", o: "Coccigodinia: Dolor persistente en la base de la columna, generalmente tras caídas sentado, partos o permanecer mucho tiempo en superficies duras.", f: "—" }
  ],
  "cresta iliaca": [
    { e: "Cresta iliaca", o: "Borde superior, grueso, curvo y fácilmente palpable del hueso ilíaco (ala del ilion), que forma el límite lateral y superior de la cadera entre las espinas ilíacas anterosuperior y posterosuperior.", f: "Sirve de inserción para los músculos abdominales (oblicuos y transverso), el dorsal ancho y el glúteo medio, protegiendo lateralmente las vísceras abdominales bajas." },
    { e: "Importancia clínica", o: "Referencia clínica (L4–L5): La línea que une ambas crestas ilíacas señala el nivel vertebral L4–L5 para realizar punciones lumbares; además, es un sitio común para obtener injertos óseos o biopsias de médula ósea.", f: "—" }
  ],
  "diafragma": [
    { e: "Diafragma", o: "Separa tórax y abdomen; se inserta en la xifoides, los seis últimos cartílagos costales y L1-L3", f: "Principal músculo de la respiración" },
    { e: "Centro tendinoso y cúpulas", o: "Aponeurosis central con cúpula derecha (más alta, sobre el hígado) e izquierda", f: "Moviliza la respiración y regula presiones toracoabdominales" },
    { e: "Aberturas principales", o: "Foramen de la vena cava (T8), hiato esofágico (T10) e hiato aórtico (T12)", f: "Paso de cava inferior, esófago y vagos, aorta y conducto torácico" },
    { e: "Inervación", o: "Nervios frénicos derecho e izquierdo (C3-C5)", f: "Control motor de la respiración" }
  ],
  "ovario": [
    { e: "Ovario", o: "Gónada femenina par con forma de almendra (aprox. 3 cm) situada en la fosa ovárica de la pelvis menor, a cada lado del útero y cerca del extremo distal de la trompa de Falopio.", f: "Cumple dos funciones esenciales: reproductiva (maduración y liberación mensual de óvulos durante la ovulación) y endocrina (producción de estrógenos y progesterona)." },
    { e: "Importancia clínica", o: "Síndrome de ovario poliquístico (SOP), quistes y torsión: Alteraciones hormonales o quistes grandes pueden causar dolor pélvico, irregularidades menstruales o torsión ovárica aguda.", f: "—" }
  ],
  "paratiroides": [
    { e: "Paratiroides", o: "Cuatro (ocasionalmente más) pequeñas glándulas endocrinas del tamaño de una lenteja situadas en la cara posterior de los lóbulos de la glándula tiroides en la parte baja del cuello.", f: "Secretan la hormona paratiroidea (PTH), esencial para mantener en equilibrio los niveles de calcio y fósforo en la sangre, huesos y riñones." },
    { e: "Importancia clínica", o: "Hiperparatiroidismo e hipoparatiroidismo: El exceso de PTH eleva el calcio en sangre causando cálculos renales y debilidad ósea; su deficiencia (frecuente tras cirugía de tiroides) provoca calambres y hormigueos por calcio bajo (hipocalcemia).", f: "—" }
  ],
  "parótida": [
    { e: "Parótida", o: "Es la glándula salival mayor más grande del cuerpo; se sitúa en la región lateral de la cara, por delante y debajo de la oreja, cubriendo la rama mandibular. Su conducto (de Stenon) desemboca frente al segundo molar superior.", f: "Produce saliva acuosa (serosa) rica en amilasa salival, indispensable para humedecer el alimento y comenzar la digestión de los carbohidratos durante la masticación." },
    { e: "Importancia clínica", o: "Parotiditis (paperas) y tumores: Su inflamación causa hinchazón dolorosa detrás de la mandíbula; el nervio facial la atraviesa, por lo que las cirugías parotídeas requieren extremo cuidado para no dañar la movilidad facial.", f: "—" }
  ],
  "pre pineal": [
    { e: "Prepineal (región prepineal)", o: "Espacio inmediatamente anterior a la glándula pineal, epitálamo y techo posterosuperior del tercer ventrículo", f: "Referente topográfico; no es una glándula independiente" },
    { e: "Funciones", o: "Integración de vías olfatorias, límbicas y emocionales en la región habenular", f: "Punto de rastreo en biomagnetismo frente a la pineal" },
    { e: "Importancia clínica", o: "Lesiones quísticas o tumorales que bloquean el LCR hacia el acueducto", f: "Pueden generar hipertensión intracraneal" }
  ],
  "trocanter mayor": [
    { e: "Trocanter mayor", o: "Gran prominencia ósea rugosa palpable en la cara lateral externa y superior del fémur (en el costado de la cadera).", f: "Actúa como brazo de palanca esencial para la inserción de los músculos glúteo medio y menor y rotadores externos de la cadera." },
    { e: "Importancia clínica", o: "Bursitis trocantérica: Inflamación de la bursa situada sobre esta prominencia ósea, causando dolor lateral agudo al caminar o dormir sobre ese costado.", f: "—" }
  ],
  "sien": [
    { e: "Sien", o: "Región lateral plana o ligeramente hundida del cráneo situada entre la frente (detrás del borde externo del ojo), el arco cigomático (por abajo) y el pabellón auricular (por atrás). En profundidad coincide con el pterion, punto de unión de los huesos frontal,…", f: "Aloja el músculo temporal (potente músculo masticatorio) y el recorrido superficial de la arteria temporal superficial." },
    { e: "Importancia clínica", o: "Vulnerabilidad del pterion (hematoma epidural): Es la zona más delgada de la pared lateral del cráneo; un golpe en la sien puede fracturarla y desgarrar la arteria meníngea media, provocando un hematoma epidural grave.", f: "—" }
  ],
  "deltoides": [
    { e: "Deltoides", o: "Músculo triangular, grueso y superficial que envuelve y da la forma redondeada al hombro. Nace en la clavícula, el acromion y la espina de la escápula, y converge en la tuberosidad deltoidea en la cara lateral del húmero.", f: "Sus tres porciones (anterior, media y posterior) permiten abducir (elevar lateralmente), flexionar y extender el brazo, además de estabilizar la cabeza humeral." },
    { e: "Importancia clínica", o: "Sitio de inyección intramuscular y nervio axilar: Su vientre medio es un sitio habitual de vacunación; la luxación de hombro puede lesionar el nervio axilar que lo inerva, atrofiando el músculo y aplanando el contorno del hombro.", f: "—" }
  ],
  "ganglios mesentéricos": [
    { e: "Ganglios mesentéricos", o: "Entre las hojas del mesenterio, a lo largo de los vasos mesentéricos; 100-150 nódulos", f: "Drenaje linfático del intestino delgado" },
    { e: "Niveles", o: "Yuxtaintestinales, intermedios y centrales (raíz del mesenterio)", f: "Confluyen en el tronco linfático intestinal" },
    { e: "Funciones", o: "Filtran bacterias, virus y antígenos y regulan la tolerancia a la microbiota", f: "Defensa inmunológica intestinal" }
  ],
  "interiliaco": [
    { e: "Interiliaco", o: "Espacio anatómico y topográfico central situado entre ambos huesos ilíacos en la parte posterior de la pelvis, abarcando la zona sobre el sacro y las vértebras lumbares bajas (L4–L5).", f: "Punto de referencia biomecánico donde convergen las fuerzas de carga entre la columna vertebral y ambas alas ilíacas." },
    { e: "Importancia clínica", o: "Referencia clínica: Utilizada en terapia física y biomagnetismo para explorar tensiones lumbosacras y disfunciones pélvicas posteriores.", f: "—" }
  ],
  "ojo": [
    { e: "Ojo", o: "Órgano sensorial esférico alojado y protegido dentro de la cavidad ósea orbitaria. Se compone de tres capas: externa fibrosa (esclerótica y córnea), media vascular (coroides, cuerpo ciliar e iris) e interna nerviosa (retina).", f: "Capta y enfoca la luz a través de la córnea y el cristalino para proyectar imágenes sobre la retina, donde los fotorreceptores las convierten en señales eléctricas que viajan por el nervio óptico hacia el cerebro." },
    { e: "Importancia clínica", o: "Cataratas, glaucoma y defectos refractivos: Opacidad del cristalino, elevación de la presión intraocular o alteraciones de enfoque (miopía, hipermetropía, astigmatismo) son las causas más frecuentes de pérdida visual.", f: "—" }
  ],
  "punta de páncreas": [
    { e: "Punta de páncreas (extremo distal de la cola)", o: "Hipocondrio izquierdo, T12-L1, por delante del riñón izquierdo, dentro del ligamento esplenorrenal", f: "Porción terminal móvil e intraperitoneal de la glándula" },
    { e: "Funciones", o: "Mayor densidad de islotes de Langerhans; acinos que inician el conducto pancreático principal", f: "Alta actividad endocrina y origen del drenaje exocrino" },
    { e: "Importancia clínica", o: "Lesión en cirugía esplénica y tumores neuroendocrinos", f: "Puede dañarse al extirpar el bazo" }
  ],
  "recto": [
    { e: "Recto", o: "Porción final del intestino grueso (de 12 a 15 cm de largo), situada en la parte posterior de la pelvis menor delante del sacro y del cóccix, que se continúa abajo con el canal anal.", f: "Actúa como reservorio temporal de las heces; cuando sus paredes se distienden, activan el reflejo que avisa la necesidad de defecar." },
    { e: "Importancia clínica", o: "Cáncer colorrectal y proctitis: El sangrado rectal, cambio en el ritmo intestinal o sensación de evacuación incompleta requieren valoración médica oportuna (colonoscopia).", f: "—" }
  ],
  "uretero": [
    { e: "Uréter (uretero)", o: "Conducto muscular par de 25-30 cm, retroperitoneal, desde la pelvis renal (L2) sobre el psoas mayor hasta la vejiga", f: "Transporta la orina mediante ondas peristálticas" },
    { e: "Estrechamientos fisiológicos", o: "Unión pieloureteral, cruce de los vasos ilíacos y unión ureterovesical", f: "Puntos donde se impactan los cálculos" },
    { e: "Importancia clínica", o: "Litiasis ureteral y cólico nefrítico; reflujo vesicoureteral", f: "El mecanismo valvular intramural evita el reflujo" }
  ],
  "bulbo raquídeo": [
    { e: "Bulbo raquídeo", o: "Estructura cónica de unos 3 cm de longitud ubicada entre el puente (por arriba) y la médula espinal (por abajo), inmediatamente por delante del cerebelo y formando el suelo inferior del cuarto ventrículo.…", f: "Controla los centros cardiorrespiratorio y vasomotor, sirve de estación de relevo y cruce de vías motoras y sensitivas entre el cerebro y la médula, e integra reflejos de la faringe, laringe y lengua." },
    { e: "Importancia clínica", o: "Síndrome bulbar lateral (de Wallenberg): Infarto de la arteria cerebelosa posteroinferior (PICA) que causa vértigo, disfagia, ronquera, pérdida sensitiva térmica/dolorosa cruzada y síndrome de Horner.", f: "—" }
  ],
  "bursa": [
    { e: "Bursa", o: "Pequeño saco fibroso lleno de una fina capa de líquido sinovial, ubicado entre huesos, tendones, ligamentos y piel en zonas de alta fricción articular (especialmente la bursa subacromial/subdeltoidea en el hombro y la bursa olecraniana en el codo).", f: "Actúa como un cojín amortiguador que reduce la fricción y el desgaste mecánico durante el movimiento repetitivo de las articulaciones." },
    { e: "Importancia clínica", o: "Bursitis: Inflamación dolorosa de la bursa por sobreuso, traumatismos, gota o infecciones, que limita el rango de movimiento articular y genera hinchazón local.", f: "—" }
  ],
  "calcáneo": [
    { e: "Calcáneo", o: "Estructura anatómica correspondiente a la región Pie (Calcaneo).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "ceja": [
    { e: "Ceja (región ciliar)", o: "Región arqueada sobre el borde supraorbitario del hueso frontal, encima de los párpados", f: "Piel, folículos pilosos y músculos frontal, corrugador y orbicular" },
    { e: "Funciones", o: "Protege los ojos del sudor, el agua y la luz directa", f: "Expresión facial y referencia topográfica" },
    { e: "Importancia clínica", o: "Laceraciones y heridas faciales", f: "Referencia para la exploración de la órbita" }
  ],
  "cerebelo": [
    { e: "Cerebelo", o: "Órgano impar situado en la fosa craneal posterior, por detrás del puente y del bulbo raquídeo y por debajo de los lóbulos occipitales (separado de ellos por la tienda del cerebelo). Consta de dos hemisferios cerebelosos unidos por el vermis central,…", f: "Coordina la precisión, fluidez y armonía de los movimientos voluntarios, regula el tono muscular, mantiene el equilibrio y la postura corporal, y participa en el aprendizaje motor." },
    { e: "Importancia clínica", o: "Ataxia cerebelosa: Las lesiones cerebelosas (por infarto, tumores, alcohol o traumatismos) producen marcha inestable, falta de coordinación al realizar movimientos dirigidos (*dismetría*), temblor de intención y habla arrastrada (*disartria*).", f: "—" }
  ],
  "cervical": [
    { e: "Cervical", o: "Comprende el segmento superior de la columna vertebral y las estructuras blandas del cuello, extendiéndose desde la base del cráneo hasta la primera vértebra torácica (T1).", f: "Sostiene y moviliza la cabeza, protege la médula espinal cervical y sirve de conducto para vasos sanguíneos vitales (carótidas, yugulares y arterias vertebrales), vías respiratorias y digestivas." },
    { e: "Importancia clínica", o: "Cervicalgia y latigazo cervical: Muy frecuente por malas posturas, tensión muscular o accidentes automovilísticos; puede irradiar dolor o hormigueo hacia los brazos si se irritan las raíces nerviosas.", f: "—" }
  ],
  "costal": [
    { e: "Costal", o: "Conjunto de 12 pares de huesos planos y curvos que forman la pared osteocartilaginosa del tórax, articulándose por detrás con la columna torácica y rodeando lateralmente la cavidad pleural.", f: "Protegen el corazón, los pulmones y los órganos abdominales superiores (hígado, bazo), y actúan como soporte dinámico para la mecánica respiratoria junto con los músculos intercostales." },
    { e: "Importancia clínica", o: "Fracturas costales y neuralgia intercostal: Traumatismos torácicos pueden fracturar las costillas causando dolor agudo al respirar profundo o riesgo de lesionar la pleura (neumotórax).", f: "—" }
  ],
  "esternocleidomastoideo": [
    { e: "Esternocleidomastoideo", o: "Músculo superficial, grueso y prominente en la cara anterolateral del cuello. Nace por dos cabezas en el esternón y la clavícula, y asciende oblicuamente hasta insertarse en la apófisis mastoides del hueso temporal.", f: "Al contraerse ambos lados, flexiona el cuello hacia adelante; al contraerse un solo lado, inclina la cabeza hacia ese mismo lado y gira la cara hacia el lado opuesto. También es músculo accesorio de la respiración." },
    { e: "Importancia clínica", o: "Tortícolis congénita o espasmódica: Su acortamiento o espasmo mantiene la cabeza inclinada y rotada; además, sirve como guía anatómica para ubicar la vena yugular interna y la arteria carótida.", f: "—" }
  ],
  "esternón": [
    { e: "Esternón", o: "Hueso plano e impar situado en la línea media anterior del pecho, formado por tres partes de arriba hacia abajo: manubrio, cuerpo y apófisis xifoides. Se articula con las clavículas y los siete primeros cartílagos costales.", f: "Forma el escudo óseo frontal que protege directamente el corazón, los grandes vasos y el timo, y da estabilidad anterior a la caja torácica." },
    { e: "Importancia clínica", o: "Esternotomía media y RCP: Es la vía de acceso estándar en cirugía de corazón abierto y el punto de compresión durante la reanimación cardiopulmonar.", f: "—" }
  ],
  "glúteo": [
    { e: "Glúteo", o: "Región muscular posterior y lateral de la cadera formada por tres capas: glúteo mayor (superficial), glúteo medio y glúteo menor (profundos).", f: "El glúteo mayor extiende y rota externamente el muslo (mantenerse erguido, subir escaleras); los glúteos medio y menor estabilizan la pelvis lateralmente al caminar." },
    { e: "Importancia clínica", o: "Inyección intramuscular y glutealgia: El cuadrante superior externo del glúteo es el sitio seguro de inyección intramuscular para evitar lesionar el nervio ciático.", f: "—" }
  ],
  "retro hepático": [
    { e: "Espacio retrohepático", o: "Detrás del hígado, sobre la vena cava inferior y las venas hepáticas", f: "Aloja la vena cava inferior, las venas hepáticas y la vía biliar" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "interciliar": [
    { e: "Interciliar (glabela)", o: "Región superficial y ósea de la línea media de la frente, entre ambas cejas y sobre la raíz nasal", f: "En profundidad se relaciona con el seno frontal y la lámina cribosa" },
    { e: "Funciones", o: "Referencia craneométrica y clínica de la línea media facial", f: "Punto de referencia para la exploración" },
    { e: "Importancia clínica", o: "Traumatismos y cirugía de la línea media frontal", f: "Relación con el seno frontal" }
  ],
  "maxilar superior": [
    { e: "Maxilar superior", o: "Hueso bilateral que conforma la mayor parte del tercio medio facial, situándose entre las órbitas oculares y la cavidad oral, y delimitando el borde inferior y lateral de la nariz.", f: "Aloja las piezas dentales superiores, da soporte estructural a los pómulos y mejillas, y contiene la cavidad neumática del seno maxilar." },
    { e: "Importancia clínica", o: "Reabsorción ósea y patología periapical: Tras la pérdida dental prolongada, el proceso alveolar se reabsorbe dificultando la colocación de implantes o prótesis.", f: "—" }
  ],
  "palma": [
    { e: "Palma", o: "Cara anterior o ventral de la mano, situada entre el pliegue de la muñeca y la base de los dedos. Posee piel gruesa, glándulas sudoríparas abundantes, la aponeurosis palmar resistente y las eminencias tenar (pulgar) e hipotenar (meñique).", f: "Resiste la fricción durante el agarre firme de objetos, alberga miles de receptores táctiles de alta precisión y protege los tendones flexores, arterias y nervios profundos." },
    { e: "Importancia clínica", o: "Contractura de Dupuytren y callosidades: El engrosamiento de la aponeurosis palmar puede retraer progresivamente los dedos hacia la palma; los cortes profundos palmares requieren reparación microquirúrgica.", f: "—" }
  ],
  "pericardio": [
    { e: "Pericardio", o: "Saco fibroso y seroso de doble capa que envuelve completamente al corazón y a la raíz de los grandes vasos en el mediastino medio. Entre sus capas existe una fina película de líquido pericárdico.", f: "Fija el corazón en su posición, evita su distensión excesiva durante el llenado sanguíneo, lo protege de infecciones vecinas y reduce la fricción con cada latido." },
    { e: "Importancia clínica", o: "Pericarditis y taponamiento cardíaco: La inflamación causa dolor torácico agudo que mejora al inclinarse hacia adelante; la acumulación excesiva de líquido comprime el corazón impidiendo que se llene correctamente.", f: "—" }
  ],
  "pre auricular": [
    { e: "Pre auricular", o: "Zona topográfica situada inmediatamente por delante del trago y del pabellón auricular, sobre la porción posterior del arco cigomático, la articulación temporomandibular (ATM) y el borde posterior de la glándula parótida.", f: "Referencia anatómica superficial para palpar la cápsula de la ATM, el pulso de la arteria temporal superficial y los ganglios linfáticos preauriculares." },
    { e: "Importancia clínica", o: "Adenopatía preauricular y disfunción de ATM: Los ganglios de esta zona se inflaman en conjuntivitis virales o infecciones oculares; el dolor profundo preauricular al masticar suele originarse en la ATM.", f: "—" }
  ],
  "arco cigomático": [
    { e: "Arco cigomático", o: "Puente óseo horizontal situado en la parte lateral de la cara y cráneo (por delante de la oreja y sobre la mejilla), formado por la unión de la apófisis temporal del hueso cigomático (por delante) y la apófisis cigomática del hueso temporal (por detrás).", f: "Protege el tendón del músculo temporal y da origen al músculo masetero, actuando como estructura de soporte y palanca en la masticación." },
    { e: "Importancia clínica", o: "Fracturas del arco cigomático: Frecuentes ante golpes laterales en la cara; pueden provocar hundimiento lateral de la mejilla y dificultad para abrir la boca (trismo) por compresión de la apófisis coronoides mandibular.", f: "—" }
  ],
  "arco del pie": [
    { e: "Arco del pie", o: "Estructura anatómica correspondiente a la región Pie (Arco Del Pie).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "cápsula renal": [
    { e: "Cápsula renal (fibrosa)", o: "Membrana de tejido conectivo denso que cubre la corteza y penetra por el hilio", f: "Protección mecánica del parénquima renal" },
    { e: "Envolturas del riñón", o: "Cápsula fibrosa, cápsula adiposa, fascia renal de Gerota y grasa pararrenal", f: "Amortiguación y fijación del riñón" },
    { e: "Importancia clínica", o: "Rotura capsular y hematoma perirrenal", f: "El traumatismo puede producir hemorragia subcapsular" }
  ],
  "carótida": [
    { e: "Carótida", o: "Gran arteria par que asciende por la región anterolateral del cuello dentro de la vaina carotídea (junto a la vena yugular interna y el nervio vago).…", f: "Es la principal vía de suministro de sangre oxigenada al cerebro, ojos, cara y cuero cabelludo. En su bifurcación aloja el seno carotídeo (regula la presión arterial) y el cuerpo carotídeo (detecta niveles de oxígeno)." },
    { e: "Importancia clínica", o: "Aterosclerosis carotídea y ACV: El estrechamiento por placas de grasa (estenosis carotídea) es una causa mayor de infarto cerebral; además, en esta arteria se palpa el pulso central de emergencia.", f: "—" }
  ],
  "cervicales": [
    { e: "Cervicales", o: "Grupo de 7 vértebras que forman el esqueleto axial del cuello, caracterizadas por tener una curvatura cóncava posterior (lordosis cervical) y forámenes en sus apófisis transversas para las arterias vertebrales.", f: "Permiten el amplio rango de movimiento de la cabeza, protegen la médula espinal cervical y forman el canal para la vascularización posterior del cerebro." },
    { e: "Importancia clínica", o: "Espondilosis y rectificación cervical: El desgaste articular o contractura muscular crónica puede rectificar la curvatura normal causando rigidez, mareos y cefalea tensional.", f: "—" }
  ],
  "cervical 1": [
    { e: "Cervical 1", o: "Primera vértebra del cuello, articulada con el cráneo (occipital) y con C2. Carece de cuerpo vertebral y disco intervertebral superior.", f: "Soporta el cráneo y permite el movimiento de flexión-extensión (decir «sí»)." },
    { e: "Importancia clínica", o: "Inestabilidad atlanto-occipital: Lesiones traumáticas severas o artritis reumatoide en este nivel ponen en riesgo directo al bulbo raquídeo.", f: "—" }
  ],
  "codo": [
    { e: "Codo", o: "Complejo articular en bisagra que une el brazo con el antebrazo, formado por tres huesos: el extremo distal del húmero y los extremos proximales del radio y el cúbito.", f: "Permite los movimientos de flexión y extensión del antebrazo, así como la pronosupinación (rotación de la palma hacia arriba o abajo) junto con la articulación radiocubital proximal." },
    { e: "Importancia clínica", o: "Epicondilitis («codo de tenista» / «de golfista»): Inflamación por sobreuso de las inserciones tendinosas en los epicóndilos lateral o medial del húmero, muy frecuente en actividades manuales o deportivas.", f: "—" }
  ],
  "1ra. costilla": [
    { e: "1ra. costilla", o: "Es la costilla más alta, corta, ancha y curva de la caja torácica. Se sitúa en la base del cuello/entrada superior del tórax, articulándose por detrás con la vértebra T1 y por delante con el manubrio del esternón a través del primer cartílago costal.", f: "Delimita el opérculo torácico superior, protege las estructuras vitales que pasan entre el cuello y el brazo (arteria y vena subclavias, plexo braquial) y sirve de inserción a los músculos escalenos anterior y medio." },
    { e: "Importancia clínica", o: "Síndrome del opérculo torácico: La compresión de los vasos subclavios o del plexo braquial contra la primera costilla produce dolor, hormigueo o frialdad en el brazo y la mano.", f: "—" }
  ],
  "costohepático": [
    { e: "Receso costohepático", o: "Entre las costillas y la cara superior del hígado", f: "Espacio de referencia anatómica donde se proyecta la vía biliar" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "cuádriceps": [
    { e: "Cuádriceps", o: "Es el grupo muscular más grande y potente de la cara anterior del muslo, compuesto por cuatro cabezas: recto femoral, vasto lateral, vasto medial y vasto intermedio, que convergen en el tendón rotuliano.", f: "Es el principal extensor de la rodilla (estirar la pierna), estabiliza la rótula y ayuda a flexionar la cadera (vía recto femoral); esencial para caminar, levantarse de una silla, correr y subir escaleras." },
    { e: "Importancia clínica", o: "Desgarros y tendinopatía rotuliana: Frecuentes en deportes explosivos; la debilidad del vasto medial suele provocar dolor anterior de rodilla o desalineación de la rótula.", f: "—" }
  ],
  "pectoral": [
    { e: "Pectoral", o: "Comprende la parte anterosuperior del tórax donde se alojan los músculos pectoral mayor (superficial) y pectoral menor (profundo), cubriendo la parrilla costal anterior.", f: "Conecta el tronco con la cintura escapular y el húmero, permitiendo aproximar, rotar internamente y flexionar el brazo, además de colaborar en la inspiración forzada." },
    { e: "Importancia clínica", o: "Desgarros y tensión postural: El acortamiento del pectoral menor es frecuente en posturas encorvadas («hombros adelantados») y puede comprimir el plexo braquial.", f: "—" }
  ],
  "trapecio": [
    { e: "Músculo trapecio", o: "Occipital y C7 → escápula", f: "Elevación y retracción de la escápula" }
  ],
  "dorsal 4": [
    { e: "Dorsal 4", o: "Cuarta vértebra torácica, ubicada en la espalda media-alta; su plano horizontal coincide por delante con el ángulo esternal (de Louis), la carina traqueal y el borde del arco aórtico.", f: "Sostiene el 4.º par de costillas y su dermatoma T4 corresponde clásicamente a la altura de los pezones en la cara anterior del tórax." },
    { e: "Importancia clínica", o: "Nivel sensitivo clínico: Referencia indispensable en neurología para determinar el nivel de una lesión medular torácica o bloqueo anestésico.", f: "—" }
  ],
  "dorsal 5": [
    { e: "Dorsal 5", o: "Quinta vértebra torácica, localizada en la zona media entre ambas escápulas.", f: "Articula el 5.º par costal y da salida a fibras del nervio esplácnico mayor (origen simpático hacia el estómago y el hígado)." },
    { e: "Importancia clínica", o: "Dorsalgia postural: Una de las vértebras más sobrecargadas por el encorvamiento crónico de la espalda.", f: "—" }
  ],
  "lumbar 4": [
    { e: "Lumbar 4", o: "Cuarta vértebra lumbar, situada en la parte baja de la espalda; su espacio inferior (L4–L5) coincide aproximadamente con la línea imaginaria que une la parte superior de ambas crestas ilíacas (línea de Tuffier).", f: "Soporta gran carga axial; su raíz L4 controla el músculo tibial anterior (levantar el pie/caminar de talones) y el reflejo rotuliano." },
    { e: "Importancia clínica", o: "Hernia discal L4–L5: Es una de las hernias de disco más frecuentes; causa lumbalgia con dolor irradiado a la pierna (ciática) y dificultad para caminar sobre los talones.", f: "—" }
  ],
  "ciego": [
    { e: "Ciego", o: "Primera porción sacular del intestino grueso, en la fosa ilíaca derecha; mide 6-7.5 cm", f: "Recibe el íleon por el orificio ileocecal y da origen al apéndice" },
    { e: "Funciones", o: "Recibe el quimo líquido; absorbe agua, sodio y electrolitos; fermentación bacteriana inicial", f: "Reservorio de transición hacia el colon ascendente" },
    { e: "Importancia clínica", o: "Apendicitis aguda (punto de McBurney); diverticulitis cecal y tumores del ciego", f: "Los tumores cecales se manifiestan con anemia ferropénica" }
  ],
  "espina del homóplato": [
    { e: "Espina del homóplato", o: "Cresta ósea prominente que cruza transversalmente la cara posterior de la escápula y se prolonga lateralmente hasta formar el acromion sobre el hombro.", f: "Separa los músculos supraespinoso e infraespinoso y da anclaje al trapecio y deltoides posterior." },
    { e: "Importancia clínica", o: "Referencia clínica: Palpable fácilmente bajo la piel; ayuda a localizar el nivel vertebral T3 y evaluar asimetrías escapulares.", f: "—" }
  ],
  "hiato": [
    { e: "Hiato esofágico", o: "Abertura ovalada en la porción muscular posterior del diafragma, a la altura de T10, ligeramente a la izquierda de la línea media", f: "Permite el paso del esófago del tórax al abdomen" },
    { e: "Pilar derecho del diafragma", o: "Fibras musculares que forman un lazo en cabestrillo alrededor del esófago", f: "Pinza diafragmática que refuerza el esfínter esofágico inferior" },
    { e: "Importancia clínica", o: "Hernia hiatal y reflujo gastroesofágico (ERGE)", f: "El ensanchamiento del hiato o el fallo del ligamento frenoesofágico permite el ascenso del estómago" }
  ],
  "ligamento hepático": [
    { e: "Ligamento falciforme", o: "Pliegue peritoneal que baja desde el diafragma; divide el hígado en lóbulo derecho e izquierdo", f: "Fija el hígado al diafragma y a la pared abdominal anterior; separa los lóbulos hepáticos" },
    { e: "Ligamento redondo", o: "Cordón fibroso en el borde libre del falciforme; es la vena umbilical obliterada", f: "Fija el hígado a la pared abdominal anterior y marca la división funcional del hígado" },
    { e: "Ligamento coronario", o: "Banda peritoneal refleja del margen superior derecho del hígado", f: "Sostiene el hígado en su posición retroperitoneal" },
    { e: "Lóbulos hepáticos y vesícula biliar", o: "Lóbulo derecho e izquierdo; vesícula asomando por el borde inferior", f: "Referencias anatómicas de la lámina (diafragma seccionado)" }
  ],
  "ligamento de páncreas": [
    { e: "Ligamento esplenorrenal (pancreaticolienal)", o: "Cara anterior del riñón izquierdo → hilio del bazo; contiene la cola del páncreas y los vasos esplénicos", f: "Sostiene la cola pancreática y conduce vasos, linfáticos y nervios" },
    { e: "Ligamento pancreatocólico", o: "Páncreas → mesocolon transverso y flexura cólica izquierda", f: "Fijación peritoneal del páncreas" },
    { e: "Fascia de Treitz", o: "Fascia retroduodenopancreática que fija cabeza, cuello y cuerpo a la pared abdominal posterior", f: "Sostén retroperitoneal del páncreas" }
  ],
  "cuerpo de páncreas": [
    { e: "Cuerpo del páncreas", o: "Porción intermedia, retroperitoneal, a la altura de L1-L2, detrás del estómago", f: "Glándula mixta: secreción exocrina y endocrina" },
    { e: "Relaciones anatómicas", o: "Cara anterior con el estómago; cara posterior sobre aorta, mesentérica superior, riñón y suprarrenal izquierdos; borde superior con la arteria esplénica", f: "Referencia anatómica de la glándula" },
    { e: "Funciones", o: "Acinos: amilasa, lipasa, tripsinógeno y bicarbonato; islotes de Langerhans: insulina, glucagón y somatostatina", f: "Digestión de nutrientes y regulación de la glucemia" },
    { e: "Importancia clínica", o: "Traumatismo pancreático, pseudoquistes y dolor «en cinturón» irradiado a la espalda", f: "Su afectación produce dolor epigástrico característico" }
  ],
  "poplíteo": [
    { e: "Poplíteo", o: "La fosa poplítea (corva) es el hueco romboidal situado detrás de la rodilla, por donde pasan la arteria y vena poplíteas y los nervios tibial y peroneo común. El músculo poplíteo se ubica en su suelo profundo.", f: "El músculo «desbloquea» la rodilla rotando el fémur/tibia al iniciar la flexión; la fosa sirve de canal protector para los vasos y nervios hacia la pierna." },
    { e: "Importancia clínica", o: "Quiste de Baker: Acumulación de líquido sinovial que forma un bulto blando detrás de la rodilla, habitualmente secundario a artrosis o lesión de menisco.", f: "—" }
  ],
  "próstata": [
    { e: "Próstata", o: "Glándula masculina impar del tamaño y forma de una nuez, situada en la pelvis menor inmediatamente debajo de la vejiga y por delante del recto, rodeando por completo el inicio de la uretra (uretra prostática).", f: "Secreta el líquido prostático, un fluido ligeramente ácido y nutritivo que representa alrededor del 30 % del volumen del semen y protege/activa a los espermatozoides." },
    { e: "Importancia clínica", o: "Hiperplasia prostática benigna (HPB) y cáncer: Su crecimiento con la edad comprime la uretra dificultando orinar; el control urológico periódico (antígeno prostático PSA) es esencial a partir de los 45–50 años.", f: "—" }
  ],
  "seno a ventricular": [
    { e: "Seno a ventricular", o: "Pequeña estructura especializada del sistema de conducción eléctrica del corazón, situada en el tabique interauricular bajo (en la base de la aurícula derecha, cerca de la válvula tricúspide y del seno coronario).", f: "Recibe el impulso eléctrico del nódulo sinoauricular y le aplica un breve retraso fisiológico (de ~0.1 s), permitiendo que las aurículas se contraigan y llenen por completo los ventrículos antes de que estos se contraigan." },
    { e: "Importancia clínica", o: "Bloqueos auriculoventriculares (AV): Fallos en su conducción eléctrica retrasan o impiden el paso del latido hacia los ventrículos, pudiendo causar bradicardia severa o requerir la implantación de un marcapasos.", f: "—" }
  ],
  "supraciliar": [
    { e: "Región supraciliar (arco superciliar)", o: "Relieve óseo y cutáneo por encima de las cejas, entre el arco superciliar y la frente", f: "Relacionada con el borde superior de la órbita" },
    { e: "Funciones", o: "Protección estructural del borde orbitario; inserción de músculos de la mímica", f: "Punto clásico de rastreo en biomagnetismo" },
    { e: "Importancia clínica", o: "Traumatismos faciales y referencia quirúrgica", f: "Zona de paso de vasos y nervios" }
  ],
  "tensor fascia lata": [
    { e: "Tensor fascia lata", o: "Músculo pequeño situado en la parte anterolateral y alta de la cadera, que nace en la espina ilíaca anterosuperior y se continúa hacia abajo con una banda fibrosa larga llamada tracto (cintilla) iliotibial, que llega hasta la tibia externa.", f: "Tensa la fascia lata para estabilizar lateralmente la cadera y la rodilla al permanecer de pie o correr, y ayuda a abducir y flexionar el muslo." },
    { e: "Importancia clínica", o: "Síndrome de la banda iliotibial: Su sobrecarga o rigidez genera fricción y dolor en la parte externa de la rodilla en corredores y ciclistas.", f: "—" }
  ],
  "amígdala cerebral": [
    { e: "Amígdala cerebral", o: "Estructura bilateral de sustancia gris con forma de almendra situada profundamente en la porción anteromedial del lóbulo temporal, justo por delante y encima del extremo anterior (cabeza) del hipocampo, formando parte central del sistema límbico.", f: "Centro clave para el procesamiento emocional, en particular la detección de amenazas, la respuesta de miedo y alerta, la memoria emocional y la valoración afectiva de los estímulos sociales." },
    { e: "Importancia clínica", o: "Trastornos de ansiedad, estrés postraumático y epilepsia: La hiperactividad amigdalina se asocia con respuestas exageradas de miedo y ansiedad; en la epilepsia del lóbulo temporal puede ser foco de crisis acompañadas de sensaciones de miedo súbito o *déjà vu*.", f: "—" }
  ],
  "aquiles": [
    { e: "Aquiles", o: "Es el tendón más grueso, fuerte y resistente del cuerpo humano, situado en la parte posterior inferior de la pierna (tobillo). Une los músculos gemelos (gastrocnemio) y sóleo con la cara posterior del hueso calcáneo (talón).", f: "Transmite la fuerza de la pantorrilla para realizar la flexión plantar (ponerse de puntillas), indispensable para caminar, correr, saltar y subir escaleras." },
    { e: "Importancia clínica", o: "Tendinitis y rotura del Aquiles: El sobreuso deportivo genera dolor y rigidez matutina; una rotura completa suele percibirse como un «chasquido o pedrada» en el talón e impide ponerse de puntas.", f: "—" }
  ],
  "caliz renal": [
    { e: "Cálices renales", o: "En el seno renal (retroperitoneal, T12-L3): 7-14 cálices menores y 2-3 mayores", f: "Inicio de las vías urinarias" },
    { e: "Funciones", o: "Recogen la orina de las papilas, la propulsan por peristalsis y están revestidos de urotelio", f: "Evitan el reflujo y la reabsorción de desechos" },
    { e: "Importancia clínica", o: "Litiasis renal y hidronefrosis", f: "La obstrucción dilata los cálices y la pelvis renal" }
  ],
  "cava": [
    { e: "Cava", o: "Gran vaso venoso sin válvulas situado en el mediastino superior y anterior derecho, formado por la unión de las venas braquiocefálicas derecha e izquierda; desciende verticalmente para desembocar en la aurícula derecha del corazón.", f: "Recoge toda la sangre desoxigenada proveniente de la cabeza, el cuello, los miembros superiores y la pared torácica para devolverla al corazón." },
    { e: "Importancia clínica", o: "Síndrome de la vena cava superior: Su compresión por tumores torácicos o trombosis provoca hinchazón de la cara, cuello y brazos, junto con dilatación de las venas superficiales del pecho.", f: "—" }
  ],
  "conducto espermático": [
    { e: "Conducto espermático", o: "Estructura tubular en forma de cordón que suspende al testículo dentro del escroto y se extiende a través del conducto inguinal hasta la pelvis. Contiene el conducto deferente, arterias testiculares, plexo venoso pampiniforme, vasos linfáticos y nervios.", f: "Irriga, drena, inerva y sostiene mecánicamente al testículo, además de transportar los espermatozoides hacia la cavidad pélvica." },
    { e: "Importancia clínica", o: "Torsión testicular y varicocele: El giro del cordón estrangula el riego sanguíneo del testículo (emergencia urológica); la dilatación de sus venas produce varicocele.", f: "—" }
  ],
  "conducto de páncreas": [
    { e: "Conducto pancreático principal (Wirsung)", o: "Nace en la cola, recorre cuerpo y cuello, gira en la cabeza y se une al colédoco", f: "Transporta el jugo pancreático hacia la ampolla hepatopancreática" },
    { e: "Conducto pancreático accesorio (Santorini)", o: "Canal secundario de la cabeza que desemboca en la papila duodenal menor", f: "Drena la parte anterior y superior de la cabeza" },
    { e: "Funciones", o: "Transporte de enzimas, secreción de agua y bicarbonato (pH ~8), regulación por secretina y colecistoquinina", f: "Neutraliza el quimo ácido y digiere nutrientes" },
    { e: "Importancia clínica", o: "Pancreatitis obstructiva, litiasis ductal y páncreas divisum", f: "La obstrucción eleva la presión intraductal y activa las enzimas" }
  ],
  "contraciego": [
    { e: "Contraciego", o: "Zona anatómica opuesta o simétrica al ciego en la fosa ilíaca izquierda", f: "Referente topográfico del biomagnetismo; no es una estructura oficial" },
    { e: "Función topográfica", o: "En la fosa ilíaca izquierda el colon distal almacena y compacta las heces antes del sigmoide y el recto", f: "Punto de rastreo contralateral frente al ciego" },
    { e: "Importancia clínica", o: "Diagnóstico diferencial del dolor en fosa ilíaca izquierda; par Ciego–Contraciego", f: "Contrasta diverticulitis sigmoidea o litiasis ureteral izquierda" }
  ],
  "coronarias": [
    { e: "Coronarias", o: "Par de arterias (coronaria derecha e izquierda) que nacen de la raíz de la aorta (justo por encima de la válvula aórtica) y recorren la superficie externa del corazón (surco coronario e interventricular) ramificándose hacia el miocardio.", f: "Proporcionan el suministro continuo de oxígeno y nutrientes al propio músculo cardíaco (miocardio), siendo su flujo mayor durante la diástole (relajación cardíaca)." },
    { e: "Importancia clínica", o: "Cardiopatía isquémica e infarto: La obstrucción de una arteria coronaria por placas de grasa y coágulos (trombosis) corta el oxígeno al miocardio provocando angina de pecho o infarto agudo.", f: "—" }
  ],
  "costal anterior": [
    { e: "Costal anterior", o: "Porción frontal de la parrilla costal situada a ambos lados del esternón, donde los arcos costales se unen a los cartílagos costales y están cubiertos por los músculos pectorales.", f: "Protege la cara anterior del corazón y los pulmones, y facilita la elevación del tórax en «asa de bomba» durante la inspiración." },
    { e: "Importancia clínica", o: "Sensibilidad diagnóstica: Zona frecuente de dolor osteocondral, traumatismos por cinturón de seguridad o irritación de las articulaciones esternocostales.", f: "—" }
  ],
  "empeine": [
    { e: "Empeine", o: "Estructura anatómica correspondiente a la región Pie (Empeine).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "escápula": [
    { e: "Escápula", o: "Hueso plano y triangular situado en la parte posterolateral y superior de la espalda, deslizándose sobre las costillas 2.ª a 7.ª. Presenta la espina, el acromion, la apófisis coracoides y la cavidad glenoidea.", f: "Conecta el húmero con la clavícula, sirve de inserción a más de 15 músculos y permite ampliar enormemente el rango de movimiento del hombro." },
    { e: "Importancia clínica", o: "Escápula alada: Si se lesiona el nervio torácico largo (que inerva el serrato anterior), el borde interno de la escápula sobresale hacia atrás como un ala.", f: "—" }
  ],
  "hueco de garganta": [
    { e: "Hueco de garganta", o: "Depresión superficial bien palpable en la línea media de la base anterior del cuello, situada inmediatamente por encima del manubrio del esternón y entre los extremos mediales de ambas clavículas.", f: "Sirve de referencia superficial para acceder a la tráquea cervical y palpar el arco aórtico o la posición central traqueal." },
    { e: "Importancia clínica", o: "Tiraje supraesternal: El hundimiento marcado de este hueco durante la inspiración es un signo clínico de dificultad respiratoria importante.", f: "—" }
  ],
  "lacrimal": [
    { e: "Lacrimal", o: "Incluye el hueso lagrimal (pequeño hueso par en la pared medial de la órbita) y el aparato lagrimal, cuya glándula principal se ubica en la esquina superolateral de la órbita.", f: "Produce, distribuye y drena la película lagrimal, esencial para nutrir, oxigenar, lubricar y proteger la córnea contra microorganismos y cuerpos extraños." },
    { e: "Importancia clínica", o: "Ojo seco y dacrioadenitis: La producción insuficiente de lágrimas causa ardor, irritación y daño corneal; la inflamación glandular produce dolor y aumento de volumen en el párpado superior externo.", f: "—" }
  ],
  "laringe": [
    { e: "Laringe", o: "Órgano tubular cartilaginoso situado en la línea media anterior del cuello (entre C3 y C6), por debajo del hueso hioides y por encima de la tráquea. Está formado por cartílagos como el tiroides («nuez de Adán»), cricoides, epiglotis y aritenoides.", f: "Permite el paso del aire, protege las vías respiratorias bajas durante la deglución y aloja las cuerdas vocales para generar la voz (fonación)." },
    { e: "Importancia clínica", o: "Laringitis y cáncer laríngeo: La inflamación viral o irritación por tabaco produce ronquera (disfonía); la dificultad respiratoria alta con estridor exige atención inmediata.", f: "—" }
  ],
  "lóbulo hepático": [
    { e: "Lóbulo derecho e izquierdo del hígado", o: "División del hígado por el ligamento falciforme", f: "Referencia anatómica de la lámina: lóbulo derecho (mayor) y lóbulo izquierdo, con el diafragma seccionado" }
  ],
  "conducto de vesícula": [
    { e: "Conducto cístico", o: "Cuello de la vesícula biliar → conducto hepático común", f: "Permite la entrada y salida de bilis; al unirse con el hepático común forma el colédoco" },
    { e: "Recorrido de la bilis", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "Transporte de la bilis hacia el intestino para digerir las grasas" },
    { e: "Importancia clínica", o: "Cálculos biliares, colecistitis y cólico biliar", f: "La obstrucción del conducto cístico bloquea el flujo de bilis" }
  ],
  "Conductos del hígado": [
    { e: "Conducto hepático derecho", o: "Lóbulo derecho del hígado → conducto hepático común", f: "Drena la bilis del lóbulo derecho" },
    { e: "Conducto hepático izquierdo", o: "Lóbulo izquierdo del hígado → conducto hepático común", f: "Drena la bilis del lóbulo izquierdo" },
    { e: "Conducto hepático común", o: "Unión de los conductos hepáticos derecho e izquierdo; se une al cístico para formar el colédoco", f: "Transporta la bilis desde el hígado hacia el colédoco" },
    { e: "Continuación de la vía biliar", o: "Conducto cístico → conducto colédoco → duodeno", f: "Conduce la bilis hacia el intestino" }
  ],
  "conducto central hepático": [
    { e: "Conducto hepático derecho", o: "Lóbulo derecho del hígado → conducto hepático común", f: "Drena la bilis del lóbulo derecho" },
    { e: "Conducto hepático izquierdo", o: "Lóbulo izquierdo del hígado → conducto hepático común", f: "Drena la bilis del lóbulo izquierdo" },
    { e: "Conducto hepático común", o: "Unión de los conductos hepáticos derecho e izquierdo; se une al cístico para formar el colédoco", f: "Transporta la bilis desde el hígado hacia el colédoco" },
    { e: "Continuación de la vía biliar", o: "Conducto cístico → conducto colédoco → duodeno", f: "Conduce la bilis hacia el intestino" }
  ],
  "perihepático": [
    { e: "Espacio perihepático", o: "Entre el hígado y el peritoneo que lo rodea (recesos hepatorrenal y subfrénico)", f: "Espacio de referencia donde se acumula líquido libre y se proyecta la vía biliar" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "Porta hepática": [
    { e: "Porta hepática (hilio hepático)", o: "Fisura transversal en la cara visceral del hígado, entre los lóbulos cuadrado y caudado; límite anterior del foramen omental (Winslow)", f: "Paso de los vasos, conductos y nervios del hígado" },
    { e: "Tríada portal", o: "Vena porta hepática (posterior, 75-80 % del flujo), arteria hepática propia (anterior e izquierda, 20-25 %) y conducto hepático común (anterior y derecha)", f: "Irrigación dual del hígado y salida de la bilis" },
    { e: "Estructuras asociadas", o: "Plexos nerviosos autónomos, vasos y ganglios linfáticos hepáticos", f: "Conducción neurovascular y drenaje linfático" },
    { e: "Importancia clínica", o: "Hipertensión portal, maniobra de Pringle, compresión biliar o vascular", f: "La cirrosis produce várices esofágicas, esplenomegalia y ascitis" }
  ],
  "vena porta": [
    { e: "Vena porta hepática", o: "Forma la parte posterior de la tríada portal en el hilio hepático", f: "Aporta el 75-80 % del flujo sanguíneo al hígado, rico en nutrientes del tubo digestivo y el bazo" },
    { e: "Porta hepática (hilio hepático)", o: "Fisura en la cara visceral del hígado", f: "Entrada de la vena porta y la arteria hepática; salida de la bilis" }
  ],
  "suprahepático": [
    { e: "Venas hepáticas (suprahepáticas)", o: "Drenan el hígado directamente en la vena cava inferior", f: "Retornan la sangre ya filtrada hacia la circulación sistémica" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "epiplón": [
    { e: "Epiplón mayor (omento mayor)", o: "Curvatura mayor del estómago y duodeno → desciende sobre el intestino y se adhiere al colon transverso", f: "Defensa inmunológica, reserva de grasa y amortiguación de las vísceras abdominales" },
    { e: "Epiplón menor (omento menor)", o: "Curvatura menor del estómago y duodeno → hígado (porta hepático); ligamentos hepatogástrico y hepatoduodenal", f: "Sostén de la tríada portal: arteria hepática, vena porta y colédoco" },
    { e: "Funciones principales", o: "Macrófagos y linfocitos (manchas lácteas), tejido adiposo y vasos gastroepiploicos", f: "Defensa (envuelve focos infecciosos), reserva energética y sostén vascular" },
    { e: "Importancia clínica", o: "Plastrón apendicular o vesicular, epiploplastia, torsión epiploica", f: "Sella microperforaciones, se usa en cirugía y su torsión causa dolor abdominal agudo" }
  ],
  "cinturon pancreático": [
    { e: "Cinturón pancreático", o: "Protocolo biomagnético sobre la proyección del páncreas en epigastrio e hipocondrio izquierdo", f: "Arreglo lineal de imanes de polaridad alternada (no es anatomía médica convencional)" },
    { e: "Configuración", o: "Cabeza (-), cuerpo (+), cola (-) y punta de la cola (+), de derecha a izquierda", f: "Secuencia de 4 a 6 imanes sobre el eje longitudinal del órgano" },
    { e: "Asociaciones", o: "Toxicidad por metales pesados, pancreatitis, disfunción digestiva y desequilibrios glucémicos", f: "Se revisa junto con Páncreas–Páncreas (Ramsés) y Estómago–Páncreas" }
  ],
  "ampolla hematopancreática": [
    { e: "Ampolla hepatopancreática (de Vater)", o: "Segunda porción del duodeno, 7-10 cm bajo el píloro", f: "Cámara donde confluyen la bilis y el jugo pancreático" },
    { e: "Formación", o: "Unión del colédoco y del conducto pancreático principal (Wirsung)", f: "Desemboca en la papila duodenal mayor" },
    { e: "Esfínter de Oddi", o: "Anillo de músculo liso que rodea la ampolla y los conductos", f: "Regula el paso intermitente de bilis y jugo pancreático e impide el reflujo" },
    { e: "Importancia clínica", o: "Pancreatitis biliar por cálculo impactado, ampuloma y disfunción del esfínter", f: "La obstrucción produce ictericia y pancreatitis aguda" }
  ],
  "epigastrio": [
    { e: "Epigastrio (región epigástrica)", o: "Abdomen superior y central, entre el diafragma y el plano subcostal, limitado por las líneas medioclaviculares", f: "Región topográfica de referencia clínica" },
    { e: "Contenido anatómico", o: "Estómago, páncreas, duodeno, lóbulo izquierdo del hígado y porción abdominal del esófago", f: "Sede de la digestión gástrica y de la proyección del dolor epigástrico" }
  ],
  "ligamento páncreas": [
    { e: "Ligamento esplenorrenal (pancreaticolienal)", o: "Cara anterior del riñón izquierdo → hilio del bazo; contiene la cola del páncreas y los vasos esplénicos", f: "Sostiene la cola pancreática y conduce vasos, linfáticos y nervios" },
    { e: "Ligamento pancreatocólico", o: "Páncreas → mesocolon transverso y flexura cólica izquierda", f: "Fijación peritoneal del páncreas" },
    { e: "Fascia de Treitz", o: "Fascia retroduodenopancreática que fija cabeza, cuello y cuerpo a la pared abdominal posterior", f: "Sostén retroperitoneal del páncreas" }
  ],
  "peripancreático": [
    { e: "Región peripancreática", o: "Espacio pararrenal anterior del retroperitoneo (L1-L2), alrededor del páncreas", f: "Aloja y amortigua la glándula" },
    { e: "Componentes", o: "Grasa peripancreática, ganglios pancreaticoduodenales, esplénicos y celíacos, vasos esplénicos y mesentéricos, plexos nerviosos", f: "Conducción neurovascular y linfática del páncreas" },
    { e: "Importancia clínica", o: "Infiltración tumoral y colecciones en pancreatitis aguda", f: "Vía de diseminación de la inflamación y del cáncer pancreático" }
  ],
  "costo diafragmático": [
    { e: "Receso costodiafragmático (seno costofrénico)", o: "Periferia inferior del hemitórax, entre la parrilla costal inferior y el diafragma", f: "Reserva de expansión pulmonar en la inspiración profunda" },
    { e: "Niveles anatómicos (espiración)", o: "8.ª costilla en la línea medioclavicular, 10.ª en la axilar media y 12.ª en la paravertebral", f: "Referencia para la punción pleural" },
    { e: "Importancia clínica", o: "Derrame pleural y toracocentesis", f: "El líquido se acumula primero en el receso costodiafragmático" }
  ],
  "subdiafragma": [
    { e: "Espacio subdiafragmático (subfrénico)", o: "Parte más alta de la cavidad peritoneal, entre el diafragma y las vísceras abdominales superiores", f: "Aloja el hígado, el estómago y el bazo" },
    { e: "División", o: "Espacio subfrénico derecho (hígado) e izquierdo (lóbulo izquierdo, fondo gástrico y bazo), separados por el ligamento falciforme", f: "Referencia anatómica y quirúrgica" },
    { e: "Importancia clínica", o: "Absceso subfrénico y neumoperitoneo", f: "Acumulación de aire o pus tras cirugía o perforación" }
  ],
  "perirrenal": [
    { e: "Espacio perirrenal", o: "Compartimento medio del retroperitoneo (T12-L3), en cono invertido", f: "Aloja la grasa perirrenal, la suprarrenal, los vasos renales y el uréter proximal" },
    { e: "Límites", o: "Cápsula fibrosa y suprarrenal por dentro; fascia renal (Gerota y Zuckerkandl) por fuera", f: "Delimita las colecciones perirrenales" },
    { e: "Funciones", o: "Colchón adiposo y sostén anatómico", f: "Amortigua traumatismos y mantiene la posición del riñón" }
  ],
  "riñón superior": [
    { e: "Polo superior del riñón", o: "Retroperitoneo superior; el izquierdo alcanza la 11.ª costilla (T12) y el derecho la 12.ª (T12-L1)", f: "Porción más alta y redondeada del riñón" },
    { e: "Relaciones", o: "Suprarrenal homolateral por dentro; diafragma, receso costodiafragmático y costillas 11-12 por detrás", f: "Referencia anatómica y quirúrgica" },
    { e: "Funciones", o: "Nefronas corticales y pirámides que drenan al cáliz mayor superior", f: "Filtración y drenaje urinario" }
  ],
  "suprarrenales": [
    { e: "Glándulas suprarrenales", o: "Sobre el polo superior de ambos riñones, en el retroperitoneo", f: "Regulación endocrina del metabolismo y del estrés" },
    { e: "Diferencias anatómicas", o: "Derecha piramidal (detrás de la cava, drena en la cava); izquierda semilunar (detrás del estómago y páncreas, drena en la vena renal izquierda)", f: "Referencia quirúrgica" },
    { e: "Funciones", o: "Aldosterona, cortisol, andrógenos y catecolaminas", f: "Equilibrio hidrosalino, glucosa, inflamación y respuesta simpática" }
  ],
  "zona suprarrenal": [
    { e: "Zona (celda) suprarrenal", o: "Retroperitoneo superior a ambos lados de la columna, T11-T12", f: "Espacio anatómico de las glándulas suprarrenales" },
    { e: "Límites", o: "Hojas anterior (Gerota) y posterior (Zuckerkandl) de la fascia renal, diafragma arriba y tabique interrenosuprarrenal abajo", f: "Delimita la celda y sus colecciones" },
    { e: "Funciones", o: "Protección y amortiguación de la glándula en grasa perirrenal", f: "Sostén frente a presiones y movimientos respiratorios" }
  ],
  "ureter": [
    { e: "Uréter (uretero)", o: "Conducto muscular par de 25-30 cm, retroperitoneal, desde la pelvis renal (L2) sobre el psoas mayor hasta la vejiga", f: "Transporta la orina mediante ondas peristálticas" },
    { e: "Estrechamientos fisiológicos", o: "Unión pieloureteral, cruce de los vasos ilíacos y unión ureterovesical", f: "Puntos donde se impactan los cálculos" },
    { e: "Funciones", o: "Peristalsis independiente de la postura; trayecto intramural valvular que evita el reflujo", f: "Protege el riñón de la presión vesical" },
    { e: "Importancia clínica", o: "Litiasis ureteral y cólico nefrítico; reflujo vesicoureteral", f: "El reflujo predispone a infecciones renales recurrentes" }
  ],
  "cisterna de quilo": [
    { e: "Cisterna de quilo (de Pecquet)", o: "Retroperitoneo, delante de L1-L2, a la derecha de la aorta y bajo el hiato aórtico", f: "Reservorio linfático que origina el conducto torácico" },
    { e: "Formación", o: "Convergencia de los troncos lumbares derecho e izquierdo y del tronco intestinal", f: "Continúa como conducto torácico hacia el ángulo venoso izquierdo" },
    { e: "Funciones", o: "Transporte de quilomicrones (grasas y vitaminas A, D, E, K), linfa de miembros inferiores y linfocitos", f: "Drenaje linfático del abdomen y del intestino" }
  ],
  "intestino delgado": [
    { e: "Intestino delgado", o: "Región central e inferior del abdomen, del píloro a la válvula ileocecal, sostenido por el mesenterio", f: "Porción más larga del tubo digestivo (6-7 m)" },
    { e: "Segmentos", o: "Duodeno (25-30 cm, fijo), yeyuno (~2.5 m) e íleon (~3.5 m, con placas de Peyer)", f: "Digestión y absorción de nutrientes" },
    { e: "Adaptaciones y funciones", o: "Pliegues circulares, vellosidades y microvellosidades", f: "Digestión terminal y absorción de carbohidratos, proteínas y lípidos" }
  ],
  "mesenterio": [
    { e: "Mesenterio", o: "Pliegue doble de peritoneo que une el yeyuno y el íleon a la pared posterior del abdomen", f: "Mantiene el intestino en su posición y facilita su movimiento" },
    { e: "Contenido", o: "Arterias y venas mesentéricas, vasos y ganglios linfáticos, nervios", f: "Transporta vasos y nervios hacia el intestino" },
    { e: "Estructuras relacionadas", o: "Peritoneo, yeyuno, íleon y arteria mesentérica superior", f: "Soporte y conexión del intestino delgado" }
  ],
  "peritoneo": [
    { e: "Peritoneo", o: "Membrana serosa que recubre la cavidad abdominal y los órganos digestivos", f: "Protege y recubre los órganos abdominales" },
    { e: "Partes", o: "Peritoneo parietal (pared abdominal), peritoneo visceral (superficie de los órganos) y cavidad peritoneal", f: "El líquido peritoneal lubrica y reduce la fricción entre vísceras" },
    { e: "Funciones", o: "Lubricación, movimiento de las vísceras y soporte de vasos, nervios y linfáticos", f: "El mesenterio está formado por dos capas de peritoneo" }
  ],
  "yeyuno": [
    { e: "Yeyuno", o: "Segunda porción del intestino delgado, entre el duodeno y el íleon, unido por el mesenterio", f: "Absorción de nutrientes y digestión química" },
    { e: "Estructura", o: "Pliegues circulares, vellosidades y microvellosidades", f: "Aumentan la superficie de absorción" },
    { e: "Funciones", o: "Absorbe aminoácidos, azúcares, vitaminas y minerales; mueve el contenido por peristalsis", f: "Transfiere los nutrientes a la circulación sanguínea y linfática" }
  ],
  "intestino medio": [
    { e: "Intestino medio (embriología)", o: "Segmento del tubo digestivo irrigado por la arteria mesentérica superior, desde el duodeno distal hasta los dos tercios proximales del colon transverso", f: "Comprende yeyuno, íleon, ciego, apéndice, colon ascendente y transverso proximal" },
    { e: "Funciones", o: "Digestión enzimática, absorción de nutrientes, agua y electrolitos; deshidratación inicial del contenido fecal", f: "Alberga tejido linfoide y microbiota comensal" },
    { e: "Importancia clínica", o: "Malrotación intestinal y vólvulo del intestino medio; isquemia mesentérica aguda", f: "El compromiso de la arteria mesentérica superior afecta extensos segmentos" }
  ],
  "sigmoides": [
    { e: "Sigmoides (colon sigmoideo)", o: "Segmento en «S» de ~40 cm, intraperitoneal y móvil, en la fosa ilíaca izquierda y pelvis menor", f: "Suspendido por el mesocolon sigmoide" },
    { e: "Funciones", o: "Reservorio que moldea y deshidrata las heces; contracciones propulsivas para la defecación", f: "Inicia el reflejo de la defecación" },
    { e: "Importancia clínica", o: "Enfermedad diverticular y diverticulitis; vólvulo sigmoideo", f: "Localización más habitual de divertículos; el vólvulo causa obstrucción mecánica" }
  ],
  "íleon": [
    { e: "Íleon", o: "Tercer tramo del intestino delgado (~3.5 m), en el cuadrante inferior derecho; termina en el ciego", f: "Paredes más delgadas y pliegues menos marcados que el yeyuno" },
    { e: "Estructura", o: "Placas de Peyer (agregados linfoides) en la mucosa", f: "Vigilancia inmunitaria de antígenos y microorganismos" },
    { e: "Funciones", o: "Absorción de nutrientes residuales, agua y electrolitos; absorción de vitamina B12 y sales biliares", f: "Termina en la válvula ileocecal" },
    { e: "Importancia clínica", o: "Enfermedad de Crohn (ileítis terminal); déficit de vitamina B12 y diarrea por sales biliares", f: "La resección del íleon terminal causa anemia megaloblástica" }
  ],
  "flanco": [
    { e: "Flanco (región lateral o lumbar)", o: "Región topográfica lateral del abdomen, entre la línea medioclavicular y la línea axilar, derecha e izquierda", f: "Incluye músculos oblicuos, transverso, colon y bordes renales" },
    { e: "Funciones", o: "Contención muscular, estabilidad del tronco y protección lateral de las vísceras", f: "Referencia clínica para palpación, dolor y abordajes laterales" },
    { e: "Importancia clínica", o: "Dolor en el flanco (litiasis renal o ureteral, pielonefritis, colon); signo de Grey Turner", f: "La equimosis lumbar sugiere pancreatitis necrohemorrágica o rotura vascular" }
  ],
  "capitis": [
    { e: "Capitis (cuero cabelludo)", o: "Tejidos blandos que cubren la bóveda craneal: piel, tejido conectivo denso, aponeurosis epicraneal, tejido areolar y pericranio (SCALP)", f: "Primera barrera mecánica y térmica de protección del cráneo" },
    { e: "Funciones", o: "Densa red vascular y folículos pilosos", f: "Protección externa, termorregulación cefálica e inmunidad" },
    { e: "Importancia clínica", o: "Laceraciones con sangrado profuso; espacio subaponeurótico («capa de peligro»)", f: "Facilita la propagación de infecciones o hematomas" }
  ],
  "cerebro": [
    { e: "Cerebro", o: "Porción más grande del encéfalo, en las fosas craneales anterior y media, sobre la tienda del cerebelo", f: "Centro de las funciones cognitivas superiores" },
    { e: "Estructura", o: "Dos hemisferios unidos por el cuerpo calloso; superficie de corteza cerebral", f: "Procesa información sensitiva y origina órdenes motoras" },
    { e: "Funciones", o: "Pensamiento, lenguaje, memoria, planificación, percepción consciente", f: "Integración sensitivo-motora voluntaria" },
    { e: "Importancia clínica", o: "Accidente cerebrovascular (isquemia o hemorragia); epilepsia y enfermedades neurodegenerativas", f: "Los déficits dependen del lóbulo afectado" }
  ],
  "coronilla": [
    { e: "Coronilla (vértex)", o: "Región más alta de la bóveda craneal, en la parte media-posterior del cuero cabelludo", f: "Punto de referencia topográfica y craneométrica" },
    { e: "Proyección profunda", o: "Porción superior de los lóbulos parietales y seno sagital superior", f: "Referencia de la línea media craneal en biomagnetismo" },
    { e: "Importancia clínica", o: "Fontanela anterior del lactante (ligeramente por delante); traumatismos de vértex; alopecia", f: "Los golpes en la coronilla se transmiten hacia la columna cervical" }
  ],
  "hipocampo": [
    { e: "Hipocampo", o: "Estructura bilateral de sustancia gris en el lóbulo temporal medial; parte del sistema límbico", f: "Se continúa con el fórnix hacia los cuerpos mamilares" },
    { e: "Funciones", o: "Consolidación de la memoria declarativa (episódica y semántica)", f: "Navegación espacial y modulación emocional de los recuerdos" },
    { e: "Importancia clínica", o: "Enfermedad de Alzheimer (atrofia temprana); epilepsia del lóbulo temporal y amnesia", f: "La esclerosis hipocampal es causa frecuente de epilepsia focal" }
  ],
  "nucleo acumbens": [
    { e: "Núcleo accumbens", o: "Pequeña estructura bilateral en el prosencéfalo basal, en la unión de la cabeza del caudado y el putamen anterior", f: "Centro del sistema mesolímbico de recompensa" },
    { e: "Funciones", o: "Motivación, placer, refuerzo positivo, saliencia y aprendizaje", f: "Puente entre el sistema límbico y el motor extrapiramidal" },
    { e: "Importancia clínica", o: "Adicciones y trastornos por sustancias; depresión y anhedonia", f: "La dopamina en el accumbens refuerza la búsqueda de recompensa" }
  ],
  "nucleos basales": [
    { e: "Núcleos basales (ganglios basales)", o: "Masas pares de sustancia gris profundas en los hemisferios, laterales al tálamo y alrededor de la cápsula interna", f: "Cuerpo estriado (caudado y putamen), globo pálido, subtalámico y sustancia negra" },
    { e: "Funciones", o: "Modulan y suavizan el control motor voluntario; inician movimientos e inhiben los no deseados", f: "Aprendizaje procedimental, tono muscular y funciones cognitivo-emocionales" },
    { e: "Importancia clínica", o: "Enfermedad de Parkinson; enfermedad de Huntington y trastornos del movimiento", f: "La lesión de la sustancia negra produce temblor, rigidez y bradicinesia" }
  ],
  "polígono de willis": [
    { e: "Polígono de Willis (círculo arterial cerebral)", o: "Anillo arterial en la base del cerebro, en la cisterna interpeduncular, alrededor del quiasma óptico", f: "Anastomosis entre el sistema carotídeo y el vertebrobasilar" },
    { e: "Funciones", o: "Vía de circulación colateral esencial para el encéfalo", f: "Compensa la obstrucción de carótidas o vertebrales" },
    { e: "Importancia clínica", o: "Aneurismas y hemorragia subaracnoidea; variaciones anatómicas", f: "La hipoplasia de segmentos reduce la compensación ante un infarto" }
  ],
  "suprasensorial": [
    { e: "Suprasensorial (áreas de asociación)", o: "Corteza de asociación parieto-temporo-occipital y prefrontal dorsolateral", f: "Integran múltiples modalidades sensoriales simultáneas" },
    { e: "Funciones", o: "Construcción de una percepción coherente del entorno y del propio cuerpo", f: "En biomagnetismo, punto de referencia en la parte alta del cráneo" },
    { e: "Importancia clínica", o: "Agnosias y síndrome de negligencia por daño en cortezas de asociación", f: "Se usa junto al eje hipofisario/pineal en protocolos de rastreo" }
  ],
  "tálamo": [
    { e: "Tálamo", o: "Masa ovalada par de sustancia gris en el diencéfalo, a cada lado del tercer ventrículo y sobre el hipotálamo", f: "Conectado por la adherencia intertalámica" },
    { e: "Funciones", o: "Estación de relevo sensorial y motora del sistema nervioso central", f: "Regula conciencia, atención, alerta y ciclo sueño-vigilia" },
    { e: "Importancia clínica", o: "Dolor talámico (síndrome de Déjerine-Roussy); alteraciones de la conciencia y temblor", f: "Lesiones bilaterales graves producen somnolencia o coma" }
  ],
  "borde calloso (der./izq.)": [
    { e: "Borde calloso (der./izq.)", o: "Zona peritrabecular y marginal que rodea la cara superior y los bordes laterales del cuerpo calloso", f: "Interfaz entre el cuerpo calloso y el sistema límbico" },
    { e: "Funciones", o: "Conecta la corteza cingulada con las fibras comisurales", f: "Modulación emocional, atención dirigida, dolor y memoria" },
    { e: "Importancia clínica", o: "Alteraciones motivacionales y de atención (apatía, abulia)", f: "Se usa en el rastreo topográfico de la línea media superior" }
  ],
  "cisura media": [
    { e: "Cisura media (fisura longitudinal cerebral)", o: "Gran hendidura vertical y medial que divide el cerebro en dos hemisferios", f: "Contiene la hoz del cerebro, los senos sagitales y las arterias cerebrales anteriores" },
    { e: "Fondo", o: "Cuerpo calloso", f: "Separa ambos hemisferios y sostiene el drenaje venoso medial" },
    { e: "Importancia clínica", o: "Meningiomas de la hoz y hematomas interhemisféricos", f: "Comprimen la cara medial de los lóbulos frontal y parietal" }
  ],
  "cisura rolando": [
    { e: "Cisura de Rolando (surco central)", o: "Surco profundo de la cara superolateral que desciende hacia la cisura de Silvio", f: "Frontera entre el lóbulo frontal (motor) y el parietal (somatosensorial)" },
    { e: "Funciones", o: "Separa la corteza motora primaria (giro precentral) de la somatosensorial (giro poscentral)", f: "Aloja el homúnculo motor y el sensorial" },
    { e: "Importancia clínica", o: "Referencia neuroquirúrgica (mapeo cortical); eventos cerebrovasculares", f: "Un infarto en la zona produce hemiparesia o pérdida sensitiva contralateral" }
  ],
  "cisura silvio": [
    { e: "Cisura de Silvio (surco lateral)", o: "Surco más largo y profundo de la cara lateral del cerebro", f: "Separa los lóbulos frontal y parietal del temporal" },
    { e: "Estructuras profundas", o: "Lóbulo de la ínsula y trayecto de la arteria cerebral media", f: "Áreas del lenguaje: Broca y Wernicke en la región perisilviana" },
    { e: "Importancia clínica", o: "Aneurismas y ACV de la arteria cerebral media; afasias", f: "Lesiones perisilvianas del hemisferio dominante afectan el lenguaje" }
  ],
  "cuerpo calloso": [
    { e: "Cuerpo calloso", o: "Mayor comisura de sustancia blanca (~200 millones de axones), en el fondo de la fisura longitudinal", f: "Comunicación interhemisférica rápida y bidireccional" },
    { e: "Porciones", o: "Pico (rostrum), rodilla, cuerpo (tronco) y esplenio (rodete)", f: "Integra información motora, sensorial y cognitiva" },
    { e: "Importancia clínica", o: "Síndrome de desconexión callosa (callosotomía o agenesia)", f: "Se pierde la transferencia de información entre hemisferios" }
  ],
  "frontoparietal": [
    { e: "Región frontoparietal", o: "Zona de transición entre el lóbulo frontal posterior y el parietal anterior", f: "Red de control ejecutivo frontoparietal" },
    { e: "Funciones", o: "Atención dirigida, memoria de trabajo, flexibilidad cognitiva y planificación motora", f: "Coordinación sensoriomotora" },
    { e: "Importancia clínica", o: "Apraxia ideomotora; alteraciones ejecutivas y atencionales", f: "Dificultad para planificar gestos sin parálisis" }
  ],
  "parietal (der.) posterior": [
    { e: "Parietal derecho posterior", o: "Porción posterior del lóbulo parietal derecho, tras el surco poscentral", f: "Corteza de asociación multimodal" },
    { e: "Funciones", o: "Percepción espacial tridimensional y mapa del propio cuerpo", f: "Atención espacial del hemicuerpo contralateral" },
    { e: "Importancia clínica", o: "Heminegligencia espacial izquierda y apraxia constructiva", f: "Dificulta copiar dibujos y reconocer el hemicuerpo izquierdo" }
  ],
  "parietal inf (der.)": [
    { e: "Parietal inferior derecho", o: "Porción inferior del lóbulo parietal derecho, bajo el surco intraparietal y detrás de la cisura de Silvio", f: "Comprende los giros supramarginal y angular" },
    { e: "Funciones", o: "Atención espacial bilateral, integración multisensorial y prosodia emocional", f: "Reconocimiento de gestos y relaciones geométricas" },
    { e: "Importancia clínica", o: "Desorientación espacial y negligencia contralateral", f: "El daño vascular o tumoral altera la atención al lado izquierdo" }
  ],
  "tallo": [
    { e: "Tallo encefálico (tronco cerebral)", o: "Estructura cilíndrica en la fosa craneal posterior, delante del cerebelo y bajo el diencéfalo", f: "Conecta los hemisferios con la médula espinal" },
    { e: "Porciones", o: "Mesencéfalo, puente (protuberancia) y bulbo raquídeo", f: "Contiene los núcleos de los pares craneales III al XII" },
    { e: "Funciones", o: "Control de funciones vitales: respiración, frecuencia cardíaca, presión arterial, deglución, tos y vómito", f: "Autopista de vías sensitivas ascendentes y motoras descendentes" },
    { e: "Importancia clínica", o: "Compresión y herniación del tronco por hipertensión intracraneal", f: "Compromete de forma grave la respiración y la conciencia" }
  ],
  "tallo parietal": [
    { e: "Tallo parietal (radiaciones parietales)", o: "Fibras de sustancia blanca que unen el tálamo con la corteza parietal", f: "Vías ascendentes y descendentes de proyección" },
    { e: "Funciones", o: "Conduce la información somatosensorial al giro poscentral", f: "Devuelve señales corticales hacia centros subcorticales" },
    { e: "Importancia clínica", o: "Hemihipoestesia contralateral", f: "Una lesión vascular o desmielinizante interrumpe las señales sensitivas" }
  ],
  "adenohipófisis": [
    { e: "Adenohipófisis (hipófisis anterior)", o: "Lóbulo anterior de la hipófisis, en la silla turca del esfenoides, bajo el hipotálamo y el quiasma óptico", f: "Origen epitelial (bolsa de Rathke); conectada por el sistema porta hipofisario" },
    { e: "Funciones", o: "Secreta GH, prolactina, TSH, ACTH, FSH y LH", f: "Regula el crecimiento, el tiroides, las suprarrenales y las gónadas" },
    { e: "Importancia clínica", o: "Adenomas hipofisarios y alteraciones hormonales", f: "Comprimen el quiasma óptico y alteran la visión" }
  ],
  "antecuerno": [
    { e: "Antecuerno (asta anterior del ventrículo lateral)", o: "En el interior del lóbulo frontal, por delante del agujero de Monro", f: "Limitado por el cuerpo calloso, el septum pellucidum y la cabeza del caudado" },
    { e: "Funciones", o: "Parte del sistema ventricular; conduce líquido cefalorraquídeo", f: "Punto topográfico de la región frontal superior lateral en biomagnetismo" },
    { e: "Importancia clínica", o: "Dilatación ventricular y hidrocefalia", f: "Referencia en imagen y cirugía" }
  ],
  "cortex prefrontal (der.)": [
    { e: "Córtex prefrontal derecho", o: "Porción anterior de la corteza frontal derecha, por delante de las áreas motora y premotora", f: "Áreas dorsolateral, ventromedial y orbitofrontal derechas" },
    { e: "Funciones", o: "Autorregulación emocional, control de impulsos, atención sostenida", f: "Percepción del riesgo, cognición social, empatía y flexibilidad" },
    { e: "Importancia clínica", o: "Alteraciones conductuales y del control emocional", f: "Lesiones traumáticas o vasculares frontales" }
  ],
  "cortex prefrontal (izq.)": [
    { e: "Córtex prefrontal izquierdo", o: "Porción anterior de la corteza frontal izquierda, por delante del área premotora y de Broca", f: "Áreas dorsolateral y orbitofrontal izquierdas" },
    { e: "Funciones", o: "Planificación lógica y secuencial, lenguaje interior y memoria de trabajo verbal", f: "Resolución analítica de problemas y regulación del estado de ánimo" },
    { e: "Importancia clínica", o: "Déficits del lenguaje y de la ejecución", f: "Alteración de la planificación y el razonamiento" }
  ],
  "corteza cerebral": [
    { e: "Corteza cerebral", o: "Capa externa de sustancia gris de 2-4 mm que recubre ambos hemisferios", f: "Plegada en giros y surcos; neocorteza de seis capas" },
    { e: "Funciones", o: "Sede de la conciencia, la percepción sensorial elaborada y el control motor voluntario", f: "Lenguaje, memoria, razonamiento y personalidad" },
    { e: "Distribución", o: "Lóbulos frontal, parietal, temporal, occipital e ínsula", f: "Cada lóbulo con funciones especializadas" }
  ],
  "craneal": [
    { e: "Región craneal (neurocráneo)", o: "Bóveda y base del cráneo; 8 huesos: frontal, 2 parietales, 2 temporales, occipital, esfenoides y etmoides", f: "Envuelve las meninges y el encéfalo" },
    { e: "Funciones", o: "Protección mecánica rígida del encéfalo y de los vasos intracraneales", f: "Protege los órganos sensoriales de la cabeza" },
    { e: "Importancia clínica", o: "Traumatismo cráneo-encefálico y fracturas", f: "Compromiso de estructuras intracraneales" }
  ],
  "frontal (der.)": [
    { e: "Frontal derecho", o: "Mitad derecha del lóbulo frontal, detrás del hueso frontal y delante de la cisura de Rolando", f: "Sobre la fosa craneal anterior derecha" },
    { e: "Funciones", o: "Motricidad voluntaria del hemicuerpo izquierdo (giro precentral)", f: "Atención visoespacial, regulación emocional y control conductual" },
    { e: "Importancia clínica", o: "Lesiones motoras contralaterales y alteraciones conductuales", f: "Déficit de atención espacial" }
  ],
  "frontal( izq.)": [
    { e: "Frontal izquierdo", o: "Mitad izquierda del lóbulo frontal, delante de la cisura de Rolando", f: "Hemisferio dominante en la mayoría de las personas" },
    { e: "Funciones", o: "Motricidad voluntaria del hemicuerpo derecho; producción del lenguaje articulado", f: "Aloja el área de Broca y la planificación verbal" },
    { e: "Importancia clínica", o: "Afasia motora (Broca) y hemiparesia derecha", f: "Lesiones vasculares o tumorales frontales" }
  ],
  "frontopolo": [
    { e: "Frontopolo (polo frontal)", o: "Extremo más anterior y redondeado de cada hemisferio (área 10 de Brodmann)", f: "Apoyado sobre la lámina orbitaria del frontal" },
    { e: "Funciones", o: "Metacognición, multitarea y planificación a largo plazo", f: "Región más evolucionada del cerebro humano" },
    { e: "Importancia clínica", o: "Alteraciones de la conciencia de sí mismo y del juicio", f: "Síndromes frontales por lesión frontopolar" }
  ],
  "hipotálamo": [
    { e: "Hipotálamo", o: "Región del diencéfalo bajo el tálamo; suelo y paredes inferiores del tercer ventrículo", f: "Puente entre el sistema nervioso y el endocrino" },
    { e: "Funciones", o: "Homeostasis: temperatura, hambre, saciedad, sed, sueño y ritmos circadianos", f: "Hormonas liberadoras e inhibidoras para la hipófisis" },
    { e: "Otras funciones", o: "Sintetiza oxitocina y vasopresina (ADH)", f: "Regulación del sistema nervioso autónomo" },
    { e: "Importancia clínica", o: "Alteraciones neuroendocrinas por lesiones hipotalámicas", f: "Disfunción hídrica, térmica y del apetito" }
  ],
  "lóbulo prefrontal": [
    { e: "Lóbulo prefrontal (corteza prefrontal bilateral)", o: "Parte anterior del lóbulo frontal de ambos hemisferios, detrás de la frente y delante de las áreas motoras", f: "Funciones ejecutivas de alto nivel" },
    { e: "Funciones", o: "Planificación, toma de decisiones, razonamiento abstracto y control inhibitorio", f: "Memoria de trabajo, personalidad y conducta social" },
    { e: "Importancia clínica", o: "Síndrome prefrontal y alteraciones del carácter", f: "Déficits ejecutivos tras lesiones frontales" }
  ],
  "lóbulo prefrontal (der.)": [
    { e: "Lóbulo prefrontal derecho", o: "Región anterior del lóbulo frontal del hemisferio derecho, detrás del hueso frontal", f: "Corteza prefrontal derecha" },
    { e: "Funciones", o: "Regulación emocional, control inhibitorio y atención sostenida", f: "Interpretación de claves sociales y evaluación de riesgos" },
    { e: "Importancia clínica", o: "Impulsividad y desinhibición conductual", f: "Alteración de la cognición social" }
  ],
  "lóbulo prefrontal (izq.)": [
    { e: "Lóbulo prefrontal izquierdo", o: "Región anterior del lóbulo frontal del hemisferio izquierdo, detrás del hueso frontal", f: "Corteza prefrontal izquierda" },
    { e: "Funciones", o: "Planificación verbal y secuencial, razonamiento lógico", f: "Memoria de trabajo e iniciativa conductual" },
    { e: "Importancia clínica", o: "Alteraciones del lenguaje y la planificación", f: "Lesiones por infarto o traumatismo" }
  ],
  "mácula": [
    { e: "Mácula (mácula lútea)", o: "Zona ovalada y amarillenta en el centro posterior de la retina, temporal al disco óptico", f: "En su centro está la fóvea central" },
    { e: "Funciones", o: "Visión central de alta resolución: leer, conducir, reconocer rostros y colores", f: "Discriminación de detalles finos" },
    { e: "Importancia clínica", o: "Degeneración macular y edema macular", f: "Causa pérdida de la visión central" }
  ],
  "macula (der.,izq.)": [
    { e: "Mácula derecha e izquierda", o: "Estructuras retinianas pares en el polo posterior de ambos globos oculares", f: "Proyectadas sobre la parte profunda de la órbita" },
    { e: "Funciones", o: "Visión central binocular, estereopsis y discriminación cromática", f: "Alineación de la mirada fina" },
    { e: "Importancia clínica", o: "Alteraciones binoculars por lesión macular", f: "Pérdida de detalles finos y percepción de profundidad" }
  ],
  "quiasma": [
    { e: "Quiasma óptico", o: "Estructura en «X» en la base del cerebro, delante del hipotálamo y sobre la silla turca", f: "Convergencia de los dos nervios ópticos" },
    { e: "Funciones", o: "Cruce parcial de las fibras nasales para la visión binocular", f: "Ambos hemisferios reciben imágenes combinadas de ambos ojos" },
    { e: "Importancia clínica", o: "Compresión por adenoma hipofisario; hemianopsia bitemporal", f: "Lesiones del quiasma alteran el campo visual" }
  ],
  "seno frontal": [
    { e: "Seno frontal", o: "Cavidades neumáticas pares dentro del hueso frontal, detrás de los arcos superciliares", f: "Separadas por un tabique óseo" },
    { e: "Funciones", o: "Aligeran el cráneo, contribuyen a la resonancia de la voz", f: "Humidifican y calientan el aire inspirado" },
    { e: "Importancia clínica", o: "Sinusitis frontal y traumatismos", f: "Amortiguador en traumatismos frontales" }
  ],
  "seno frontal (izq.)": [
    { e: "Seno frontal izquierdo", o: "Cavidad neumática de la mitad izquierda del hueso frontal, sobre la órbita y ceja izquierda", f: "Separado del derecho por un tabique óseo" },
    { e: "Funciones", o: "Humidificación y calentamiento del aire, aligeramiento óseo", f: "Resonancia vocal del lado izquierdo" },
    { e: "Importancia clínica", o: "Sinusitis y colecciones del seno", f: "Referencia en cirugía endoscópica" }
  ],
  "angulo": [
    { e: "Angulo", o: "Punto y región ósea donde el cuerpo horizontal de la mandíbula se encuentra con su rama ascendente vertical, ubicado en la parte posterolateral e inferior de la mejilla, justo por debajo y delante del lóbulo de la oreja.…", f: "Proporciona soporte estructural al tercio inferior del rostro y actúa como palanca mecánica fundamental para la masticación y el cierre potente de la boca." },
    { e: "Importancia clínica", o: "Fracturas mandibulares y disfunción de ATM: Es una de las zonas más frecuentes de fractura ante traumatismos faciales; además, suele presentar dolor o tensión muscular en casos de bruxismo o trastornos temporomandibulares.", f: "—" }
  ],
  "canto del ojo": [
    { e: "Canto del ojo", o: "Son las dos esquinas o ángulos donde se unen el párpado superior y el párpado inferior: el canto medial (interno), cercano a la raíz de la nariz y al saco lagrimal, y el canto lateral (externo), próximo al hueso cigomático.", f: "Mantienen la forma, tensión y alineación de la hendidura palpebral, protegiendo la superficie ocular y dirigiendo la película lagrimal hacia el punto y conducto lagrimal en el canto medial." },
    { e: "Importancia clínica", o: "Dacriocistitis y lesiones canthales: El canto medial es un punto clave en la obstrucción o infección del sistema lagrimal; además, las laceraciones en esta zona requieren reparación cuidadosa para evitar epífora (lagrimeo crónico).", f: "—" }
  ],
  "comisura": [
    { e: "Comisura", o: "Es el ángulo lateral de la boca donde se unen el labio superior y el labio inferior, situado sobre el modiolo (nodo muscular donde convergen fibras del orbicular de los labios, buccinador y elevadores/depresores).", f: "Permite la apertura, cierre y sellado hermético de la cavidad oral, fundamentales para la masticación, la deglución, la fonación y las expresiones faciales (como la sonrisa)." },
    { e: "Importancia clínica", o: "Queilitis angular (boqueras) y parálisis facial: La inflamación o infección fúngica/bacteriana de la comisura causa fisuras dolorosas; su caída unilateral es un signo clásico de parálisis del nervio facial (VII par) o evento cerebrovascular.", f: "—" }
  ],
  "conducto lacrimal": [
    { e: "Conducto lacrimal", o: "Conducto membranoso y óseo que desciende desde el saco lagrimal (ubicado en la fosa lagrimal de la órbita medial) a través del hueso maxilar hasta desembocar en el meato inferior de la cavidad nasal.", f: "Drena el exceso de lágrimas desde la superficie ocular hacia la nariz, manteniendo un equilibrio adecuado de lubricación sin desbordamiento." },
    { e: "Importancia clínica", o: "Obstrucción nasolagrimal (epífora): Frecuente en recién nacidos y adultos mayores; impide el drenaje normal provocando lagrimeo constante y riesgo de infecciones del saco lagrimal (dacriocistitis).", f: "—" }
  ],
  "cuerda bucal": [
    { e: "Cuerda bucal", o: "Aunque coloquialmente se les llama «cuerdas bucales», su término anatómico correcto es cuerdas vocales (pliegues vocales). Se ubican en el interior de la laringe (no en la boca),…", f: "Vibran al pasar el aire espirado para producir la fonación (voz), y se cierran durante la deglución para proteger las vías respiratorias inferiores de la aspiración de alimentos o líquidos." },
    { e: "Importancia clínica", o: "Disfonía, nódulos y laringitis: El uso excesivo de la voz, el reflujo o las infecciones virales inflaman las cuerdas vocales generando ronquera o afonía.", f: "—" }
  ],
  "dentadura": [
    { e: "Dentadura", o: "Conjunto completo de piezas dentales implantadas en los procesos alveolares del maxilar superior y la mandíbula, organizadas en dos arcos (superior e inferior): incisivos, caninos, premolares y molares.", f: "Realiza la masticación mecánica (corte, desgarro y trituración de alimentos), contribuye a la articulación del habla y mantiene la dimensión vertical y estética facial." },
    { e: "Importancia clínica", o: "Caries, enfermedad periodontal y maloclusión: La pérdida o desalineación de piezas altera la digestión inicial, favorece infecciones sistémicas y sobrecarga la articulación temporomandibular.", f: "—" }
  ],
  "dental": [
    { e: "Dental", o: "Estructura mineralizada dura alojada en el alvéolo dentario. Se compone de corona (visible, cubierta de esmalte), cuello y raíz (fijada por el ligamento periodontal y cubierta de cemento), con dentina interna y una cámara pulpar central con vasos y nervios.", f: "Participa en la fragmentación mecánica de los alimentos y transmite estímulos de presión, temperatura y dolor a través de su pulpa e inervación trigeminal." },
    { e: "Importancia clínica", o: "Pulpitis y absceso dental: Las caries profundas que alcanzan la pulpa generan dolor intenso y pueden propagar infecciones hacia el maxilar, la mandíbula o los espacios profundos de la cara y el cuello.", f: "—" }
  ],
  "glándula palatina": [
    { e: "Glándula palatina", o: "Conjunto de numerosas glándulas salivales menores de tipo mucoso situadas en la submucosa del paladar duro posterior y del paladar blando.", f: "Secretan saliva rica en mucina de manera continua para lubricar el paladar, proteger la mucosa oral y facilitar la formación y deslizamiento del bolo alimenticio durante la deglución." },
    { e: "Importancia clínica", o: "Tumores de glándulas salivales menores: El paladar es el sitio más común de neoplasias de glándulas salivales menores (como el adenoma pleomorfo).", f: "—" }
  ],
  "glándula salivar": [
    { e: "Glándula salivar", o: "Estructuras exocrinas distribuidas alrededor de la cavidad oral. Se dividen en tres pares mayores (parótidas, submandibulares y sublinguales) y cientos de glándulas menores en labios, mejillas, paladar y lengua.", f: "Producen y secretan saliva, esencial para humedecer la mucosa oral, iniciar la digestión enzimática de los almidones (amilasa salival), proteger los dientes (amortiguación de pH y calcio) y defender frente a bacterias (lisozima, IgA)." },
    { e: "Importancia clínica", o: "Sialolitiasis y xerostomía: La formación de cálculos obstruye los conductos provocando dolor e hinchazón al comer; la disminución de saliva (boca seca) favorece caries e infecciones orales.", f: "—" }
  ],
  "hueco maxilar": [
    { e: "Hueco maxilar", o: "Cavidad neumática par más grande de los senos paranasales, con forma piramidal, excavada dentro del cuerpo del hueso maxilar superior, por debajo de la órbita y por encima de las raíces de los molares y premolares superiores.", f: "Aligera el peso del cráneo facial, calienta y humidifica el aire inspirado, contribuye a la resonancia de la voz y amortigua golpes en la mejilla." },
    { e: "Importancia clínica", o: "Sinusitis maxilar y origen odontogénico: Su suelo está muy cerca de las raíces dentales superiores, por lo que una infección molar puede extenderse fácilmente hacia el seno maxilar.", f: "—" }
  ],
  "labio": [
    { e: "Labio", o: "Pliegues musculomembranosos móviles que delimitan la abertura oral. Están formados por el músculo orbicular de la boca, revestidos externamente por piel, internamente por mucosa y unidos por la zona de transición rojiza (bermellón).", f: "Cierran la boca durante la masticación y deglución, intervienen en la succión, permiten articular consonantes bilabiales y labiodentales (*p, b, m, f, v*) y expresan emociones." },
    { e: "Importancia clínica", o: "Herpes labial, queilitis y labio leporino: Zona sensible a infecciones virales (VHS-1), daño solar crónico (queilitis actínica) y alteraciones congénitas del desarrollo facial.", f: "—" }
  ],
  "labio (sup)": [
    { e: "Labio (sup)", o: "Pliegue musculomucoso superior de la boca, extendido desde la base de la nariz hasta la hendidura oral. En su línea media presenta un surco vertical denominado filtrum y el arco de Cupido en el bermellón.", f: "Proporciona sellado oral anterior, participa en la pronunciación de sonidos bilabiales y labiodentales, y define la estética de la sonrisa y el tercio inferior del rostro." },
    { e: "Importancia clínica", o: "Fisura labial (labio leporino) y triángulo de peligro: Es la ubicación más común de fisuras faciales congénitas; además, infecciones en el labio superior pueden drenar hacia el seno cavernoso por las venas faciales sin válvulas.", f: "—" }
  ],
  "lengua (izq.)": [
    { e: "Lengua (izq.)", o: "Hemicuerpo izquierdo de la lengua, separado de la mitad derecha por el tabique fibroso lingual medio. Está inervado motoramente por el nervio hipogloso izquierdo y sensitivamente por el trigémino y el nervio facial (cuerda del tímpano) en sus dos tercios anter…", f: "Contribuye de forma simétrica al empuje del bolo alimenticio, la pronunciación precisa y la percepción gustativa y táctil del lado izquierdo de la boca." },
    { e: "Importancia clínica", o: "Lesiones laterales e inervación unilateral: Los bordes laterales de la lengua son zonas frecuentes de traumatismo dental o lesiones neoplásicas; la atrofia o desviación hacia la izquierda indica afectación del nervio hipogloso izquierdo.", f: "—" }
  ],
  "lunar": [
    { e: "Lunar", o: "Lesión cutánea benigna formada por una agrupación localizada de melanocitos (células productoras de melanina) en la epidermis o la dermis de la piel facial.", f: "No cumple una función fisiológica esencial; representa una variación localizada de pigmentación cutánea. *(En biomagnetismo, un lunar en el rostro suele considerarse como referencia cutánea de rastreo).*" },
    { e: "Importancia clínica", o: "Vigilancia dermatológica (regla ABCDE): En la cara, por la exposición solar crónica, debe vigilarse cualquier cambio en Asimetría, Bordes, Color, Diámetro o Evolución para descartar melanoma.", f: "—" }
  ],
  "malar": [
    { e: "Malar", o: "Hueso par, compacto e irregular que forma la prominencia de la mejilla y parte del suelo y pared lateral de la órbita ocular. Se articula con los huesos frontal, temporal, maxilar y esfenoides.", f: "Da forma y proyección lateral al rostro, protege el globo ocular y sirve de inserción al músculo masetero para la masticación." },
    { e: "Importancia clínica", o: "Fractura del complejo cigomático-malar: Frecuente en traumatismos faciales directos; puede causar hundimiento del pómulo, visión doble (diplopía) y adormecimiento de la mejilla por lesión del nervio infraorbitario.", f: "—" }
  ],
  "mandíbula": [
    { e: "Mandíbula", o: "Es el hueso más grande, fuerte y el único hueso móvil del cráneo facial. Tiene forma de herradura (cuerpo horizontal) con dos ramas ascendentes que se articulan con el hueso temporal formando la articulación temporomandibular (ATM).", f: "Sostiene los dientes inferiores, permite los movimientos de apertura, cierre, protrusión y lateralidad para la masticación y el habla, e inserta los músculos masticatorios y del suelo de la boca." },
    { e: "Importancia clínica", o: "Trastornos de ATM, bruxismo y luxaciones: El dolor mandibular, chasquidos articulares o limitación de apertura son comunes en el estrés o mala oclusión; los golpes frontales suelen causar fracturas en el cuerpo o los cóndilos.", f: "—" }
  ],
  "maxilar (inf)": [
    { e: "Maxilar (inf)", o: "Término clásico para la mandíbula, situada en el tercio inferior del rostro y unida al cráneo a través de las articulaciones temporomandibulares (ATM).", f: "Aloja la arcada dental inferior y ejecuta la mecánica principal de trituración de los alimentos junto con los músculos masticatorios." },
    { e: "Importancia clínica", o: "Patología articular y fracturas: Zona clave en odontología, ortodoncia y cirugía maxilofacial para corregir maloclusiones, fracturas o quistes mandibulares.", f: "—" }
  ],
  "maxilar (sup)": [
    { e: "Maxilar (sup)", o: "Hueso par y central del esqueleto facial medio que se fusiona en la línea media. Forma el techo de la boca (paladar duro), el suelo de las órbitas, las paredes laterales de la cavidad nasal y aloja en su interior al seno maxilar.", f: "Sostiene los dientes superiores, estructura la parte media del rostro y distribuye las fuerzas masticatorias hacia la base del cráneo." },
    { e: "Importancia clínica", o: "Fracturas de Le Fort y sinusitis: Traumatismos faciales severos pueden fracturar este hueso comprometiendo la mordida y las órbitas; las infecciones dentales superiores pueden perforar hacia el seno maxilar.", f: "—" }
  ],
  "maxilar superior (der.)": [
    { e: "Maxilar superior (der.)", o: "Mitad derecha del hueso maxilar superior, situada por debajo de la órbita derecha, lateral a la fosa nasal derecha y por encima de la arcada dental superior derecha.", f: "Sostiene los dientes superiores derechos, aloja el seno maxilar derecho y canaliza el nervio infraorbitario derecho (sensibilidad de la mejilla y labio superior derecho)." },
    { e: "Importancia clínica", o: "Sinusitis maxilar derecha y neuralgia: El dolor localizado bajo el ojo derecho o en los molares superiores derechos suele originarse en el seno maxilar derecho o en raíces dentales del mismo lado.", f: "—" }
  ],
  "mejilla": [
    { e: "Mejilla", o: "Pared lateral blanda de la cavidad oral y región central lateral de la cara. Está formada por piel, tejido subcutáneo (incluyendo la bolsa adiposa de Bichat), el músculo buccinador y mucosa oral interna.", f: "Mantiene el alimento entre las arcadas dentales durante la masticación, ayuda a soplar o succionar y participa en la expresión facial." },
    { e: "Importancia clínica", o: "Aftas, mordedura crónica y parotiditis: La mucosa interna sufre frecuentemente lesiones por fricción dental; el aumento de volumen externo puede reflejar infecciones dentales o inflamación de la glándula parótida.", f: "—" }
  ],
  "mentón": [
    { e: "Mentón", o: "Prominencia ósea y cutánea anterior en la línea media inferior de la mandíbula (sínfisis y protuberancia mentoniana), cubierta por el músculo mentoniano.", f: "Otorga proyección y equilibrio estético al tercio inferior del rostro, sirve de inserción muscular para elevar y evertir el labio inferior y resiste fuerzas de impacto frontal." },
    { e: "Importancia clínica", o: "Traumatismos indirectos: Un golpe directo en el mentón transmite fuerza hacia atrás pudiendo fracturar los cóndilos mandibulares cerca de la oreja.", f: "—" }
  ],
  "mordida": [
    { e: "Mordida", o: "Relación de contacto y encaje dinámico entre los dientes de la arcada superior (maxilar) y la arcada inferior (mandíbula) cuando se cierra la boca.", f: "Distribuye de manera equilibrada las fuerzas de masticación, protege las encías y los dientes del desgaste excesivo y mantiene la estabilidad de la articulación temporomandibular (ATM)." },
    { e: "Importancia clínica", o: "Maloclusión y bruxismo: Una mordida desalineada genera desgaste dental prematuro, dolores de cabeza, tensión cervical y disfunción de la ATM.", f: "—" }
  ],
  "nariz": [
    { e: "Nariz", o: "Estructura piramidal situada en el centro del rostro, formada por un esqueleto superior óseo (huesos nasales) y un armazón inferior cartilaginoso (cartílagos laterales y alares), dividida internamente en dos fosas nasales por el tabique nasal.", f: "Permite el ingreso del aire respiratorio filtrándolo, calentándolo y humidificándolo; además, alberga el epitelio olfatorio en su techo para el sentido del olfato y actúa como cámara de resonancia vocal." },
    { e: "Importancia clínica", o: "Desviación septal, rinitis y epistaxis: La obstrucción nasal dificulta la respiración y el sueño; el plexo vascular anterior (de Kiesselbach) es el origen más común de los sangrados nasales.", f: "—" }
  ],
  "nervio facial": [
    { e: "Nervio facial", o: "Nervio craneal mixto que nace en el puente (protuberancia), atraviesa el hueso temporal (conducto facial) y emerge por el foramen estilomastoideo, penetrando en la glándula parótida donde se divide en cinco ramas principales hacia los músculos de la cara.", f: "Motora: Controla todos los músculos de la expresión facial (cerrar ojos, sonreír, fruncir el ceño). Sensitiva/Especial: Recoge el gusto de los dos tercios anteriores de la lengua." },
    { e: "Importancia clínica", o: "Parálisis de Bell: Inflamación aguda del nervio que produce parálisis repentina de un lado del rostro (incapacidad para cerrar el ojo, caída de la comisura labial y pérdida del gusto anterior).", f: "—" }
  ],
  "nervio facial (der./izq.)": [
    { e: "Nervio facial (der./izq.)", o: "Par bilateral del VII par craneal que se distribuye de forma simétrica hacia la hemicara derecha e izquierda tras atravesar la respectiva glándula parótida.", f: "Asegura la simetría facial, la oclusión ocular bilateral protectora, la expresión emocional equilibrada y la secreción lagrimal y salival en ambos lados." },
    { e: "Importancia clínica", o: "Asimetría diagnóstica: Evaluar ambos lados permite diferenciar una parálisis facial periférica (afecta toda la hemicara, incluida la frente) de una central (como un ACV, donde suele conservarse el movimiento de la frente).", f: "—" }
  ],
  "nervio trigémino": [
    { e: "Nervio trigémino", o: "Es el nervio craneal sensitivo más grande; nace en el puente y forma el ganglio de Gasser, desde donde se divide en tres ramas: oftálmica (V1) (frente y ojo), maxilar (V2) (mejilla, labio superior y dientes superiores) y mandibular (V3) (mandíbula,…", f: "Sensitiva: Transmite casi toda la sensibilidad táctil, térmica y dolorosa de la cara, córnea, mucosas y dientes. Motora (rama V3): Controla los músculos de la masticación (masetero, temporal y pterigoideos)." },
    { e: "Importancia clínica", o: "Neuralgia del trigémino: Trastorno doloroso severo caracterizado por descargas eléctricas breves e intensas en la cara, desencadenadas incluso por estímulos leves como hablar, masticar o tocarse.", f: "—" }
  ],
  "ojo (der./izq.)": [
    { e: "Ojo (der./izq.)", o: "Par de globos oculares alojados simétricamente en las órbitas derecha e izquierda, controlados por seis músculos extraoculares cada uno.", f: "Permiten la visión binocular y estereoscópica (percepción de profundidad y distancia), fusionando las imágenes de ambos ojos en la corteza visual." },
    { e: "Importancia clínica", o: "Estrabismo y diplopía: La desalineación muscular o parálisis nerviosa unilateral impide la fusión de ambas imágenes generando visión doble o ambliopía en la infancia.", f: "—" }
  ],
  "párpado": [
    { e: "Párpado", o: "Pliegues musculocutáneos móviles situados por delante del globo ocular, reforzados por láminas fibrosas (tarso) que contienen las glándulas de Meibomio.", f: "Protegen mecánicamente al ojo, bloquean el exceso de luz durante el sueño y distribuyen la película lagrimal con cada parpadeo para evitar la resequedad corneal." },
    { e: "Importancia clínica", o: "Orzuelo, chalazión y ptosis: La obstrucción o infección de las glándulas palpebrales genera bultos dolorosos; la caída del párpado superior (ptosis) puede indicar afectación neurológica o muscular.", f: "—" }
  ],
  "piso orbital": [
    { e: "Piso orbital", o: "Pared inferior delgada de la cavidad orbitaria, formada principalmente por la cara orbitaria del hueso maxilar superior, junto con porciones de los huesos cigomático y palatino. Separa el globo ocular del seno maxilar.", f: "Sostiene y soporta el peso del globo ocular, la grasa periorbitaria y el músculo recto inferior." },
    { e: "Importancia clínica", o: "Fractura en estallido (*blowout*): Un golpe directo en el ojo suele romper este delgado suelo óseo hacia el seno maxilar, pudiendo atrapar el músculo recto inferior y provocar visión doble al mirar hacia arriba.", f: "—" }
  ],
  "pómulo (der.)": [
    { e: "Pómulo (der.)", o: "Prominencia malar del lado derecho de la cara, ubicada bajo el reborde orbitario inferior derecho y por encima del seno maxilar derecho.", f: "Protege el cuadrante inferolateral de la órbita derecha y sirve de anclaje para la musculatura de la sonrisa y masticación derecha." },
    { e: "Importancia clínica", o: "Evaluación focal: La asimetría o sensibilidad localizada en el pómulo derecho permite orientar el diagnóstico hacia fractura cigomática derecha, sinusitis maxilar derecha o neuralgia infraorbitaria.", f: "—" }
  ],
  "retronasal": [
    { e: "Retronasal", o: "Región posterior a las fosas nasales (nasofaringe o cavum), ubicada detrás de las coanas, encima del paladar blando y debajo de la base del cráneo (esfenoides).", f: "Conduce el aire inspirado hacia la garganta y pulmones, ventila el oído medio a través de la trompa de Eustaquio y participa en la percepción aromática de los alimentos (olfato retronasal)." },
    { e: "Importancia clínica", o: "Goteo retronasal y adenoides: El exceso de moco que cae hacia la garganta causa tos crónica e irritación faríngea; en niños, el agrandamiento de las adenoides obstruye la respiración nasal.", f: "—" }
  ],
  "seno esfenoidal": [
    { e: "Seno esfenoidal", o: "Cavidad neumática par (generalmente asimétrica) situada profundamente dentro del cuerpo del hueso esfenoides, en el centro de la base del cráneo, justo detrás de la nariz y por debajo de la silla turca (hipófisis) y del quiasma óptico.", f: "Reduce el peso del cráneo, participa en la resonancia vocal y climatización del aire y ofrece un corredor quirúrgico seguro hacia la hipófisis." },
    { e: "Importancia clínica", o: "Abordaje transesfenoidal y sinusitis: Es la vía estándar utilizada en neurocirugía para operar tumores de la hipófisis; su inflamación puede causar dolor profundo en el centro o detrás de la cabeza y complicaciones visuales.", f: "—" }
  ],
  "seno etmoidal": [
    { e: "Seno etmoidal", o: "Conjunto de pequeñas cavidades aéreas (de 3 a 18 celdillas por lado) ubicadas dentro del hueso etmoides, exactamente entre ambos ojos (pared medial de las órbitas) y por debajo de la base del lóbulo frontal.", f: "Aligera la estructura facial media, humidifica el aire y sirve de barrera térmica y mecánica entre la cavidad nasal y las órbitas oculares." },
    { e: "Importancia clínica", o: "Etmoiditis y celulitis orbitaria: Debido a que solo una finísima lámina ósea (*lámina papirácea*) lo separa del ojo, una sinusitis etmoidal en niños puede propagarse rápidamente a la órbita.", f: "—" }
  ],
  "seno nasal": [
    { e: "Seno nasal", o: "Espacios aéreos pares que se extienden desde las narinas hasta las coanas, separados por el tabique nasal y rodeados por los cornetes nasales (superior, medio e inferior).", f: "Filtra partículas, calienta y humidifica el aire que viaja hacia los pulmones, recibe el drenaje de los senos paranasales y del conducto lagrimal, y aloja el sentido del olfato." },
    { e: "Importancia clínica", o: "Rinitis y pólipos nasales: La inflamación de la mucosa o los pólipos bloquean el flujo aéreo y el drenaje de los senos paranasales, generando congestión y pérdida del olfato (anosmia).", f: "—" }
  ],
  "seno paranasal": [
    { e: "Seno paranasal", o: "Conjunto de cuatro pares de cavidades llenas de aire excavadas en los huesos del cráneo que rodean la nariz: frontales, maxilares, etmoidales y esfenoidales, todos comunicados con las fosas nasales.", f: "Aligeran el peso del cráneo, actúan como cajas de resonancia para la voz, producen moco protector y acondicionan (calientan y humidifican) el aire inspirado." },
    { e: "Importancia clínica", o: "Sinusitis (rinosinusitis): La infección viral, bacteriana o inflamación alérgica bloquea sus orificios de drenaje provocando presión facial, cefalea, congestión y secreción nasal.", f: "—" }
  ],
  "cisura de silvio": [
    { e: "Cisura de silvio", o: "Surco más largo y profundo de la cara lateral del cerebro; se extiende desde la base del encéfalo hacia atrás y arriba, separando el lóbulo temporal (por debajo) de los lóbulos frontal y parietal (por encima).…", f: "Delimita los lóbulos cerebrales laterales y sirve de eje anatómico para la red perisilviana del lenguaje (áreas de Broca y Wernicke) en el hemisferio dominante." },
    { e: "Importancia clínica", o: "Eventos cerebrovasculares y afasias: La oclusión o hemorragia de la arteria cerebral media en esta cisura afecta el lenguaje y la movilidad/sensibilidad contralateral.", f: "—" }
  ],
  "conducto oído": [
    { e: "Conducto oído", o: "Canal tubular ligeramente curvo (unos 2.5 cm de largo) excavado en el hueso temporal que se extiende desde la concha del pabellón auricular (oreja) hasta la membrana timpánica. Su tercio externo es cartilaginoso y sus dos tercios internos son óseos.", f: "Conduce y amplifica las ondas sonoras hacia el tímpano; sus glándulas ceruminosas producen cerumen para lubricar, atrapar polvo y proteger contra infecciones." },
    { e: "Importancia clínica", o: "Otitis externa («oído de nadador») y tapones de cerumen: La humedad o traumatismos locales favorecen infecciones bacterianas dolorosas; la acumulación de cera causa hipoacusia conductiva reversible.", f: "—" }
  ],
  "lóbulo de oreja": [
    { e: "Lóbulo de oreja", o: "Porción inferior, blanda y colgante del pabellón auricular (oreja), compuesta por piel y tejido adiposo y conectivo vascularizado (carece de cartílago en su interior).", f: "No interviene directamente en la captación acústica, aunque contribuye a la estética facial y a la termorregulación cutánea periférica." },
    { e: "Importancia clínica", o: "Laceraciones, queloides y signo de Frank: Zona común de cicatrices hipertróficas o queloides tras perforaciones; el pliegue diagonal en el lóbulo (signo de Frank) se ha estudiado como posible marcador cutáneo asociado a riesgo cardiovascular en adultos.", f: "—" }
  ],
  "oído (der.)": [
    { e: "Oído (der.)", o: "Órgano auditivo y vestibular del lado derecho, contenido dentro del hueso temporal derecho y conectado con la nasofaringe a través de la trompa de Eustaquio derecha.", f: "Capta estímulos sonoros y de aceleración del lado derecho, permitiendo junto con el oído izquierdo la localización espacial del sonido (audición binaural)." },
    { e: "Importancia clínica", o: "Evaluación unilateral: El dolor, supuración, zumbido (acúfeno) o pérdida auditiva exclusiva del oído derecho orienta a patología local derecha (otitis, tapón de cerumen o lesión cocleovestibular ipsilateral).", f: "—" }
  ],
  "oreja": [
    { e: "Oreja", o: "Estructura cartilaginosa elástica par, cubierta de piel, situada en la cara lateral del cráneo sobre la región temporal. Presenta relieves característicos: hélix, antihélix, trago, antitrago, concha y lóbulo.", f: "Recoge y canaliza las ondas sonoras hacia el conducto auditivo externo y ayuda a identificar si un sonido proviene de adelante, atrás, arriba o abajo." },
    { e: "Importancia clínica", o: "Otohematoma y pericondritis: Traumatismos directos pueden acumular sangre entre el cartílago y el pericondrio, con riesgo de deformidad estética («oreja en coliflor») si no se drena oportunamente.", f: "—" }
  ],
  "retromastoides": [
    { e: "Retromastoides", o: "Espacio topográfico situado por detrás de la apófisis mastoides del hueso temporal, en la zona de transición hacia el hueso occipital y la región posterior de la nuca. En profundidad se relaciona con el seno venoso sigmoideo y músculos suboccipitales.", f: "Sirve de anclaje muscular cervical posterior y referencia topográfica craneal para abordajes neuroquirúrgicos de la fosa posterior. *(En biomagnetismo médico se emplea como punto de rastreo detrás de la mastoides).*" },
    { e: "Importancia clínica", o: "Trombosis del seno sigmoideo y cefaleas cervicales: Infecciones mastoideas severas pueden extenderse hacia atrás afectando el seno venoso; la tensión muscular local suele desencadenar dolor irradiado hacia la oreja o la nuca.", f: "—" }
  ],
  "sien (der.)": [
    { e: "Sien (der.)", o: "Región lateral derecha de la cabeza ubicada entre el canto externo del ojo derecho y la oreja derecha, sobre el músculo temporal y el pterion del lado derecho.", f: "Protege las ramas vasculares temporales derechas y aloja la inserción superior del músculo temporal derecho para la masticación." },
    { e: "Importancia clínica", o: "Arteritis temporal y migraña unilateral: El dolor pulsátil, sensibilidad al tacto o engrosamiento arterial en la sien derecha puede asociarse a cefalea vascular o arteritis de células gigantes en adultos mayores.", f: "—" }
  ],
  "temporal (der.)": [
    { e: "Temporal (der.)", o: "Región lateral derecha del cráneo y del hemisferio cerebral derecho, por debajo de la cisura de Silvio derecha y encima del oído derecho.", f: "En la mayoría de las personas (hemisferio no dominante), el lóbulo temporal derecho se especializa en la memoria visual y espacial, el reconocimiento de rostros, la música y la prosodia (tono emocional del habla)." },
    { e: "Importancia clínica", o: "Prosopagnosia y epilepsia derecha: Su afectación puede dificultar reconocer caras familiares o alterar la percepción musical y la entonación emocional.", f: "—" }
  ],
  "temporo lateral": [
    { e: "Temporo lateral", o: "Porción externa y lateral del lóbulo temporal (formada por los giros temporales superior, medio e inferior), situada por debajo de la cisura de Silvio y visible en la superficie lateral del cerebro.", f: "Integra el procesamiento auditivo complejo, la percepción del habla, el reconocimiento visual de objetos de alto nivel y el almacenamiento de memoria semántica (conceptos y conocimientos generales)." },
    { e: "Importancia clínica", o: "Agnosia auditiva y deterioro semántico: Lesiones en esta región alteran la capacidad de interpretar sonidos conocidos, palabras o identificar objetos visualmente.", f: "—" }
  ],
  "yunque": [
    { e: "Yunque", o: "Huesecillo medio de la cadena osicular situada en la cavidad del oído medio (dentro del hueso temporal). Tiene forma de muela o yunque, articulándose lateralmente con el martillo y medialmente con el estribo.", f: "Transmite y amplifica mecánicamente las vibraciones sonoras desde el martillo hacia el estribo para llevarlas al oído interno (ventana oval)." },
    { e: "Importancia clínica", o: "Otosclerosis y luxación osicular: La fijación o desarticulación del yunque tras infecciones crónicas o traumatismos craneales interrumpe la conducción del sonido generando hipoacusia conductiva.", f: "—" }
  ],
  "área visual": [
    { e: "Área visual", o: "Se localiza en la parte más posterior del lóbulo occipital, principalmente alrededor y dentro de las paredes de la cisura calcarina en la cara medial de ambos hemisferios cerebrales (área 17 de Brodmann o V1),…", f: "Recibe y procesa la información visual procedente de la retina (a través del cuerpo geniculado lateral del tálamo) para construir la percepción consciente de formas, colores, luz, movimiento y profundidad." },
    { e: "Importancia clínica", o: "Hemianopsia homónima y ceguera cortical: Un infarto en la arteria cerebral posterior que dañe la corteza visual de un hemisferio provoca pérdida de visión en el campo visual opuesto;…", f: "—" }
  ],
  "cuarto ventrículo": [
    { e: "Cuarto ventrículo", o: "Cavidad llena de líquido cefalorraquídeo (LCR) con forma de tienda o rombo situada en la fosa craneal posterior, entre el puente y el bulbo raquídeo (por delante) y el cerebelo (por detrás).…", f: "Permite la circulación, drenaje y producción parcial (a través de su plexo coroideo) del líquido cefalorraquídeo, amortiguando el tronco encefálico y el cerebelo." },
    { e: "Importancia clínica", o: "Hidrocefalia obstructiva: Tumores o malformaciones en la fosa posterior (como el meduloblastoma o la malformación de Chiari) pueden bloquear la salida del cuarto ventrículo, acumulando líquido y elevando peligrosamente la presión intracraneal.", f: "—" }
  ],
  "región occipital": [
    { e: "Región occipital", o: "Región superficial y profunda posterior del cráneo situada por detrás de la región parietal y por encima de la nuca baja (región suboccipital). Incluye piel gruesa cabelluda, aponeurosis epicraneal, el vientre occipital del músculo occipitofrontal,…", f: "Protege el polo posterior del encéfalo y el cerebelo, sirve de inserción muscular para mantener la postura de la cabeza y proporciona la inervación sensitiva del cuero cabelludo posterior." },
    { e: "Importancia clínica", o: "Neuralgia occipital y cefalea tensional: La irritación o compresión de los nervios occipitales por tensión muscular cervical provoca dolor punzante o urente que nace en la nuca y se irradia hacia la coronilla o detrás de los ojos.", f: "—" }
  ],
  "temporoccipital": [
    { e: "Temporoccipital", o: "Zona de transición cortical y craneal situada en la parte posteroinferior y lateral del cerebro, donde convergen la porción posterior del lóbulo temporal y la porción anterior y lateral del lóbulo occipital (sobre la unión de los huesos temporal y occipital).", f: "Integra el procesamiento visual complejo con la memoria y el lenguaje: es fundamental para el reconocimiento de rostros (área fusiforme facial), la lectura rápida de palabras, el reconocimiento de objetos y la percepción del movimiento." },
    { e: "Importancia clínica", o: "Prosopagnosia y alexia: Lesiones en la corteza temporooccipital (especialmente en el giro fusiforme o su conexión con la vía visual) pueden impedir reconocer caras familiares o provocar dificultad adquirida para leer.", f: "—" }
  ],
  "adenoides": [
    { e: "Adenoides", o: "Masa de tejido linfoide situada en la pared posterosuperior de la nasofaringe (techo de la garganta detrás de la nariz), cerca de la desembocadura de la trompa de Eustaquio.", f: "Forman parte del anillo linfático de Waldeyer, actuando como primera línea de defensa inmunológica en la infancia al atrapar y combatir virus y bacterias inhalados por la nariz." },
    { e: "Importancia clínica", o: "Hipertrofia adenoidea: Su agrandamiento en niños obstruye la respiración nasal, provocando respiración bucal, ronquidos, apnea del sueño e infecciones recurrentes del oído medio (otitis).", f: "—" }
  ],
  "amígdala palatina": [
    { e: "Amígdala palatina", o: "Par de masas ovaladas de tejido linfoide alojadas en las fosas amigdalinas (paredes laterales de la orofaringe), situadas entre los pilares palatogloso y palatofaríngeo a los lados del fondo de la boca.", f: "Integran el anillo de Waldeyer; producen linfocitos y anticuerpos para neutralizar patógenos que ingresan por vía oral o nasal." },
    { e: "Importancia clínica", o: "Amigdalitis (anginas): Inflamación infecciosa viral o bacteriana que causa dolor intenso al tragar (odinofagia), fiebre, enrojecimiento y placas blanquecinas; en casos complicados puede formar un absceso periamigdalino.", f: "—" }
  ],
  "amígdala palatina (der./izq.)": [
    { e: "Amígdala palatina (der./izq.)", o: "Estructuras linfoides pares situadas simétricamente en la pared lateral derecha e izquierda de la orofaringe, visibles al abrir la boca detrás del paladar blando.", f: "Proporcionan vigilancia inmunológica bilateral para la vía aérea y digestiva superior." },
    { e: "Importancia clínica", o: "Asimetría amigdalina: Aunque ambas suelen inflamarse a la par en infecciones comunes, un aumento de tamaño marcado y unilateral persistente requiere evaluación médica para descartar abscesos o procesos neoplásicos.", f: "—" }
  ],
  "angina": [
    { e: "Angina", o: "En el uso cotidiano y clínico en español, el término anginas se refiere popularmente a las amígdalas palatinas y al estrechamiento posterior de la cavidad oral (istmo de las fauces) que da paso a la orofaringe.", f: "Actúa como puerta inmunológica y de tránsito para el aire y el bolo alimenticio entre la boca y la garganta." },
    { e: "Importancia clínica", o: "Faringoamigdalitis aguda: Infección frecuente caracterizada por inflamación de la garganta, fiebre y ganglios cervicales sensibles.", f: "—" }
  ],
  "carótida (der.)": [
    { e: "Carótida (der.)", o: "Arteria carótida común derecha que nace del tronco braquiocefálico (a diferencia de la izquierda, que nace directo del cayado aórtico) y asciende por el lado derecho del cuello.", f: "Irriga la hemicara derecha y el hemisferio cerebral derecho mediante sus ramas externa e interna." },
    { e: "Importancia clínica", o: "Déficit neurológico contralateral: La obstrucción o embolia en la carótida interna derecha produce síntomas en el lado izquierdo del cuerpo (debilidad o pérdida sensitiva) y posible ceguera transitoria del ojo derecho.", f: "—" }
  ],
  "cervical 2": [
    { e: "Cervical 2", o: "Segunda vértebra cervical; su rasgo distintivo es una proyección ósea vertical en su parte anterior llamada apófisis odontoides (diente), que encaja en el arco anterior del atlas (C1).", f: "Actúa como pivote mecánico para permitir el movimiento de rotación de la cabeza (decir «no»)." },
    { e: "Importancia clínica", o: "Fractura de la odontoides: Lesión seria frecuente en caídas de adultos mayores o accidentes de tráfico, con alto riesgo de compresión medular alta.", f: "—" }
  ],
  "cervical 3": [
    { e: "Cervical 3", o: "Tercera vértebra cervical, situada debajo del axis (C2). Presenta el diseño típico de vértebra cervical: cuerpo pequeño, forámenes transversos (por donde pasan las arterias vertebrales) y apófisis espinosa bífida.", f: "Contribuye a la curvatura lordótica normal del cuello y da salida a la raíz nerviosa C3, clave en la sensibilidad lateral del cuello y junto con C4–C5 en la inervación del diafragma (nervio frénico)." },
    { e: "Importancia clínica", o: "Compresión radicular C3: Puede causar dolor en la parte lateral del cuello, nuca y región superior del trapecio.", f: "—" }
  ],
  "cervical 4": [
    { e: "Cervical 4", o: "Cuarta vértebra cervical, situada en la zona media del cuello, a la altura aproximada del borde superior del cartílago tiroides.", f: "Da estabilidad y movilidad cervical media; su raíz nerviosa C4 es esencial para la sensibilidad de los hombros y forma el componente principal del nervio frénico que controla la respiración diafragmática." },
    { e: "Importancia clínica", o: "Lesión medular C4 o superior: Puede paralizar el diafragma y requerir soporte ventilatorio mecánico.", f: "—" }
  ],
  "cervical 5": [
    { e: "Cervical 5", o: "Quinta vértebra cervical, localizada en la región media-inferior del cuello.", f: "Participa en la flexión-extensión cervical y protege la salida de la raíz nerviosa C5, que controla el músculo deltoides (levantar el brazo), el bíceps y la sensibilidad externa del hombro." },
    { e: "Importancia clínica", o: "Radiculopatía C5: Una hernia discal C4–C5 provoca debilidad para elevar el brazo, disminución del reflejo bicipital y dolor en el hombro.", f: "—" }
  ],
  "cervical 6": [
    { e: "Cervical 6", o: "Sexta vértebra cervical, ubicada cerca de la base del cuello, a nivel del cartílago cricoides.", f: "Soporta gran carga mecánica cervical; su raíz nerviosa C6 inerva la extensión de la muñeca, el bíceps y la sensibilidad del antebrazo lateral y dedo pulgar." },
    { e: "Importancia clínica", o: "Hernia discal C5–C6: Es uno de los niveles más frecuentes de desgaste cervical; causa hormigueo hacia el pulgar e índice y debilidad al extender la muñeca.", f: "—" }
  ],
  "cervical 7": [
    { e: "Cervical 7", o: "Séptima y última vértebra cervical, de transición hacia la columna torácica. Se distingue fácilmente al palpar la base posterior del cuello por su apófisis espinosa larga y no bífida.", f: "Sirve de anclaje muscular firme para ligamentos nucales y trapecio; su raíz C7 controla el músculo tríceps (extender el codo), la flexión de la muñeca y la sensibilidad del dedo medio." },
    { e: "Importancia clínica", o: "Hernia discal C6–C7: Nivel muy común de radiculopatía cervical; genera dolor irradiado por detrás del brazo hasta el dedo medio y debilidad del tríceps.", f: "—" }
  ],
  "cérvico": [
    { e: "Cérvico", o: "Término topográfico utilizado en clínica y terapia manual para designar la región cervical o la zona de transición cérvico-dorsal (C7–T1) en la base posterior del cuello.", f: "Transfiere las cargas mecánicas y el movimiento entre la columna cervical móvil y la columna torácica rígida." },
    { e: "Importancia clínica", o: "Sobrecarga postural: Es una de las zonas donde con mayor frecuencia se acumula tensión muscular, rigidez y puntos gatillo asociados al uso prolongado de pantallas.", f: "—" }
  ],
  "cuello": [
    { e: "Cuello", o: "Segmento anatómico estrecho que conecta la cabeza con el tronco (tórax), delimitado arriba por la base de la mandíbula y del cráneo, y abajo por las clavículas y el manubrio del esternón.", f: "Sirve de corredor compacto para estructuras vitales: vía aérea (laringe, tráquea), vía digestiva (faringe, esófago), grandes vasos (carótidas, yugulares), glándulas (tiroides, paratiroides), nervios (vago, frénico, plexo cervical) y médula espinal." },
    { e: "Importancia clínica", o: "Traumatismos y masas cervicales: Cualquier inflamación ganglionar, aumento tiroideo o herida penetrante requiere evaluación cuidadosa por la cercanía de grandes vasos y vías respiratorias.", f: "—" }
  ],
  "cuello de fémur": [
    { e: "Cuello de fémur", o: "*(Nota topográfica: Aunque se incluye en esta lista, anatómicamente no se encuentra en el cuello cervical sino en la cadera/muslo proximal).Es el segmento óseo estrecho e inclinado del fémur que une la cabeza femoral (dentro del acetábulo) con el cuerpo del fé…", f: "Transmite el peso del tronco desde la pelvis hacia las piernas y actúa como brazo de palanca para los músculos glúteos durante la marcha." },
    { e: "Importancia clínica", o: "Fractura de cadera (cuello femoral): Muy común en adultos mayores con osteoporosis tras caídas laterales; puede interrumpir el riego sanguíneo hacia la cabeza femoral provocando necrosis avascular.", f: "—" }
  ],
  "elevador escápula": [
    { e: "Elevador escápula", o: "Músculo largo y acintado situado en la parte posterolateral del cuello; nace en las apófisis transversas de las vértebras C1 a C4 y desciende hasta insertarse en el ángulo superior medial de la escápula (omóplato).", f: "Eleva y rota ligeramente la escápula hacia abajo; cuando la escápula está fija, ayuda a inclinar y extender lateralmente el cuello." },
    { e: "Importancia clínica", o: "Contractura cervical («tortícolis»): Es uno de los músculos que más se acorta y duele por estrés, malas posturas frente al computador o dormir en posición inadecuada.", f: "—" }
  ],
  "epiclavio": [
    { e: "Epiclavio", o: "Término topográfico que designa la zona situada inmediatamente por encima de la clavícula (fosa supraclavicular), en la base anterolateral del cuello. En profundidad aloja el plexo braquial, la arteria subclavia y la cúpula pulmonar.", f: "Punto de referencia anatómica para palpar ganglios linfáticos supraclaviculares, el pulso subclavio y el trayecto nervioso hacia el brazo." },
    { e: "Importancia clínica", o: "Ganglio de Virchow: El aumento de tamaño de un ganglio supraclavicular izquierdo suele ser un signo clínico relevante de procesos inflamatorios o neoplásicos torácicos o abdominales.", f: "—" }
  ],
  "epiglotis": [
    { e: "Epiglotis", o: "Lámina de cartílago elástico con forma de hoja situada en la parte superior de la laringe, detrás de la base de la lengua y del hueso hioides, proyectándose sobre la entrada de la glotis.", f: "Actúa como una válvula protectora dinámica: permanece abierta para permitir el paso del aire hacia la tráquea y se pliega hacia atrás al tragar para evitar que alimentos o líquidos entren en la vía aérea (aspiración)." },
    { e: "Importancia clínica", o: "Epiglotitis aguda: Inflamación infecciosa rápida que puede obstruir gravemente la vía respiratoria causando estridor, babeo y dificultad para respirar (emergencia médica).", f: "—" }
  ],
  "esplenio (izq.)": [
    { e: "Esplenio (izq.)", o: "Músculo plano y ancho situado en la parte posterior y lateral izquierda del cuello (*splenius capitisy *splenius cervicis*), que se origina en el ligamento nucal y vértebras C7–T6 y asciende hasta el hueso occipital y la apófisis mastoides izquierda.", f: "Extiende la cabeza junto con el lado derecho; al contraerse de forma aislada, inclina y gira la cabeza hacia la izquierda." },
    { e: "Importancia clínica", o: "Contractura unilateral: Su tensión suele causar rigidez cervical izquierda y dolor referido hacia la sien o detrás del ojo izquierdo.", f: "—" }
  ],
  "garganta": [
    { e: "Garganta", o: "Término común que engloba la faringe (tubo muscular que se extiende desde detrás de la nariz y boca hasta el esófago) y la entrada de la laringe, situadas en la parte anterior y media del cuello.", f: "Conduce de forma coordinada el aire hacia los pulmones y los alimentos hacia el esófago, además de participar en la resonancia vocal y la defensa inmunitaria." },
    { e: "Importancia clínica", o: "Faringitis y reflujo faringolaríngeo: Irritación viral, bacteriana o por ácido gástrico que genera ardor, tos seca y carraspeo frecuente.", f: "—" }
  ],
  "hueso hioides": [
    { e: "Hueso hioides", o: "Pequeño hueso impar en forma de herradura («U») situado en la parte anterior y superior del cuello, justo debajo de la mandíbula y por encima del cartílago tiroides. Es el único hueso del cuerpo humano que no se articula directamente con ningún otro hueso;…", f: "Actúa como anclaje móvil para los músculos de la lengua, el suelo de la boca, la faringe y la laringe, permitiendo hablar y tragar con fluidez." },
    { e: "Importancia clínica", o: "Fractura del hioides: Relativamente rara por su movilidad, pero de gran relevancia en medicina legal y traumatismos cervicales directos (estrangulación o impactos frontales en el cuello).", f: "—" }
  ],
  "nuca": [
    { e: "Nuca", o: "Región posterior del cuello situada desde la base del hueso occipital hasta la prominencia vertebral C7. Está formada por piel gruesa, ligamento nucal y músculos profundos y superficiales (trapecio, esplenios, semiespinoso y suboccipitales).", f: "Sostiene el cráneo contra la gravedad, mantiene la postura erecta y permite la extensión y rotación cervical posterior." },
    { e: "Importancia clínica", o: "Rigidez de nuca y cefalea: La rigidez dolorosa al flexionar el cuello es un signo de alarma en infecciones meníngeas (meningitis), mientras que las contracturas musculares originan cefalea tensional común.", f: "—" }
  ],
  "tráquea": [
    { e: "Tráquea", o: "Conducto respiratorio tubular (de unos 10 a 12 cm de largo) que desciende por la línea media anterior del cuello desde la laringe (C6) hacia el tórax, donde se bifurca en los bronquios principales. Está reforzada por anillos cartilaginosos en forma de «C».", f: "Conduce el aire limpio, tibio y húmedo hacia y desde los pulmones; su mucosa ciliada atrapa y expulsa partículas y moco hacia la garganta." },
    { e: "Importancia clínica", o: "Traqueostomía y compresión traqueal: Es el sitio de acceso de emergencia para asegurar la respiración cuando hay obstrucción laríngea; bocios grandes o tumores pueden desviarla o comprimirla.", f: "—" }
  ],
  "vago": [
    { e: "Vago", o: "Par de nervios craneales (X par) que descienden simétricamente por las regiones laterales del cuello dentro de las vainas carotídeas hacia el tórax y el abdomen.", f: "Coordina la respuesta de relajación, digestión y recuperación del organismo (sistema parasimpático), además de funciones vitales de deglución y fonación." },
    { e: "Importancia clínica", o: "Disautonomía y reflejo vagal: El desequilibrio en el tono vagal se asocia con mareos ortostáticos, bradicardia o alteraciones digestivas funcionales.", f: "—" }
  ],
  "vago (izq.)": [
    { e: "Vago (izq.)", o: "Nervio vago del lado izquierdo, que desciende por el cuello izquierdo entre la arteria carótida común izquierda y la vena yugular interna izquierda, pasando por delante del arco aórtico en el tórax.", f: "Da origen al nervio laríngeo recurrente izquierdo (que rodea el arco aórtico y sube a la laringe) y participa en la regulación del nódulo auriculoventricular cardíaco y la motilidad gástrica anterior." },
    { e: "Importancia clínica", o: "Estimulación del nervio vago izquierdo: Es el lado preferido en medicina para implantar estimuladores vagales (tratamiento de epilepsia refractaria y depresión) porque tiene menor efecto directo sobre el ritmo cardíaco que el vago derecho.", f: "—" }
  ],
  "acromium": [
    { e: "Acromium", o: "Prominencia ósea plana y triangular que constituye la extensión lateral y superior de la espina de la escápula (omóplato). Se articula con el extremo lateral de la clavícula formando la articulación acromioclavicular y forma el techo óseo de la articulación de…", f: "Protege la articulación glenohumeral y los tendones del manguito rotador desde arriba, y sirve de sitio de inserción para los músculos deltoides y trapecio." },
    { e: "Importancia clínica", o: "Síndrome de pinzamiento subacromial: La forma curva o la presencia de espolones óseos en el acromion puede estrechar el espacio subacromial y comprimir el tendón del supraespinoso, causando dolor al elevar el brazo.", f: "—" }
  ],
  "arteria axilar": [
    { e: "Arteria axilar", o: "Gran vaso arterial que continúa a la arteria subclavia al cruzar el borde lateral de la primera costilla y recorre la profundidad de la axila hasta el borde inferior del músculo redondo mayor, donde pasa a llamarse arteria braquial.", f: "Es la principal fuente de irrigación arterial oxigenada para todo el miembro superior, además de irrigar las paredes de la axila, la región escapular y parte de la mama." },
    { e: "Importancia clínica", o: "Traumatismos y luxaciones de hombro: Su estrecha relación con el plexo braquial y la cabeza humeral la expone a lesiones en luxaciones glenohumerales graves o heridas penetrantes en la axila.", f: "—" }
  ],
  "axila": [
    { e: "Axila", o: "Espacio piramidal situado bajo la articulación del hombro, entre la pared lateral del tórax y la parte superior del brazo. Contiene grasa, ganglios linfáticos axilares, la arteria y vena axilares y los fascículos del plexo braquial.", f: "Permite el paso seguro de vasos sanguíneos y nervios desde el cuello y el tórax hacia el brazo, y facilita el drenaje linfático de la extremidad superior y la glándula mamaria." },
    { e: "Importancia clínica", o: "Adenopatías axilares: La inflamación o aumento de tamaño de los ganglios axilares es un signo clave en infecciones del brazo y en la evaluación diagnóstica del cáncer de mama.", f: "—" }
  ],
  "biceps": [
    { e: "Biceps", o: "Músculo anterior y superficial del brazo formado por dos cabezas (cabeza larga, que nace en el tubérculo supraglenoideo de la escápula, y cabeza corta, en la apófisis coracoides) que se unen para insertarse en la tuberosidad del radio en el antebrazo.", f: "Es un potente supinador del antebrazo (girar la palma hacia arriba) y flexor del codo; también colabora ligeramente en la flexión del hombro." },
    { e: "Importancia clínica", o: "Tendinitis bicipital y rotura de la cabeza larga: La fricción en el surco bicipital provoca dolor en la cara anterior del hombro; su rotura completa produce una deformidad visible conocida como signo de «Popeye».", f: "—" }
  ],
  "braquial": [
    { e: "Braquial", o: "La región braquial corresponde al brazo propiamente dicho (entre el hombro y el codo). El músculo braquial anterior se sitúa en el compartimento anterior profundo del brazo, debajo del bíceps, extendiéndose desde la mitad inferior del húmero hasta el cúbito.", f: "El músculo braquial es el flexor más potente y puro del codo, actuando de forma independiente a la posición de giro (pronación o supinación) del antebrazo." },
    { e: "Importancia clínica", o: "Lesión nerviosa y contractura: Al estar inervado por el nervio musculocutáneo, su debilidad afecta la flexión del codo; en traumatismos graves del codo puede sufrir calcificación heterotópica (*miositis osificante*).", f: "—" }
  ],
  "bursa (der./izq.)": [
    { e: "Bursa (der./izq.)", o: "Bolsas sinoviales pares situadas simétricamente en las articulaciones de los hombros (subacromiales) y codos (olecranianas) de ambos miembros superiores.", f: "Amortiguan de manera bilateral el deslizamiento tendinoso en los movimientos de elevación del brazo y apoyo del codo." },
    { e: "Importancia clínica", o: "Evaluación comparativa: La bursitis unilateral suele deberse a traumatismo o sobrecarga mecánica del brazo dominante, mientras que la afectación bilateral puede sugerir procesos inflamatorios sistémicos (como artritis reumatoide).", f: "—" }
  ],
  "cúbito": [
    { e: "Cúbito", o: "Hueso largo situado en el lado medial (interno, del lado del meñique) del antebrazo, paralelo al radio. Su extremo proximal presenta el olécranon (la prominencia dura del codo) y la escotadura troclear que se articula con el húmero.", f: "Estabiliza la articulación del codo, sirve de eje fijo alrededor del cual gira el radio durante la pronosupinación y da inserción a músculos flexores y extensores del antebrazo." },
    { e: "Importancia clínica", o: "Fractura de olécranon y del bastonazo: Golpes directos al proteger la cara suelen fracturar la diáfisis cubital; las caídas sobre la mano o codo pueden fracturar el olécranon afectando la extensión del brazo.", f: "—" }
  ],
  "dedo anular": [
    { e: "Dedo anular", o: "Cuarto dedo de la mano, situado entre el dedo medio y el meñique. Está formado por tres falanges (proximal, media y distal) articuladas con el cuarto metacarpiano.", f: "Contribuye a la fuerza de prensión (agarre de fuerza) junto con el meñique y el dedo medio, y aporta estabilidad a la palma." },
    { e: "Importancia clínica", o: "Contractura de Dupuytren y avulsión tendinosa: Es el dedo más frecuentemente afectado por el engrosamiento fibroso de la fascia palmar (Dupuytren); también presenta riesgo de lesiones por anillos atrapados (*ring avulsion*).", f: "—" }
  ],
  "dedo índice": [
    { e: "Dedo índice", o: "Segundo dedo de la mano, ubicado entre el pulgar y el dedo medio. Posee tres falanges y un músculo extensor propio (*extensor indicis*) que le permite moverse con gran independencia.", f: "Es esencial para la pinza fina de precisión junto con el pulgar (escribir, abotonar, manipular objetos pequeños) y para señalar o explorar texturas." },
    { e: "Importancia clínica", o: "Síndrome del túnel carpiano y artrosis: Su sensibilidad (junto al pulgar y medio) suele alterarse cuando se comprime el nervio mediano en la muñeca.", f: "—" }
  ],
  "dedo medio": [
    { e: "Dedo medio", o: "Tercer dedo y el más largo de la mano, situado en el eje central entre el índice y el anular, alineado con el tercer metacarpiano.", f: "Forma el eje mecánico central de la mano para el equilibrio de agarre y contribuye tanto a la fuerza de empuñamiento como a la precisión digital." },
    { e: "Importancia clínica", o: "Dedo en gatillo y radiculopatía C7: Puede sufrir atrapamiento de su tendón flexor en la base palmar; el hormigueo exclusivo en el dedo medio orienta hacia irritación de la raíz nerviosa cervical C7.", f: "—" }
  ],
  "deltoides (der.)": [
    { e: "Deltoides (der.)", o: "Músculo triangular superficial que recubre la articulación del hombro derecho, extendiéndose desde la cintura escapular derecha hasta el tercio medio del húmero derecho.", f: "Ejecuta la elevación, flexión y extensión del brazo derecho, siendo particularmente solicitado en personas diestras para levantar cargas o realizar actividades por encima de la cabeza." },
    { e: "Importancia clínica", o: "Tendinopatía y dolor referido: La sobrecarga repetitiva en el lado derecho genera dolor lateral en el hombro que suele empeorar al dormir sobre ese costado o elevar el brazo.", f: "—" }
  ],
  "dorso de la mano": [
    { e: "Dorso de la mano", o: "Cara posterior o superior de la mano, opuesta a la palma. Presenta piel fina y móvil, una prominente red venosa dorsal, escaso tejido subcutáneo y el paso superficial de los tendones extensores de los dedos.", f: "Permite el deslizamiento libre de los tendones extensores al abrir la mano y constituye una vía de drenaje venoso superficial esencial." },
    { e: "Importancia clínica", o: "Acceso venoso e infecciones: Es el sitio más común para canalizar vías intravenosas periféricas; debido a su piel delgada y laxa, las infecciones o golpes en la mano suelen manifestarse aquí con marcada inflamación (edema).", f: "—" }
  ],
  "hombro": [
    { e: "Hombro", o: "Región proximal de unión entre el tronco y el brazo, integrada por la articulación glenohumeral (cabeza del húmero y cavidad glenoidea de la escápula), las articulaciones acromioclavicular y esternoclavicular, y el manguito rotador.", f: "Es la articulación con mayor rango de movilidad del cuerpo humano, permitiendo colocar la mano en casi cualquier posición tridimensional en el espacio." },
    { e: "Importancia clínica", o: "Luxación y síndrome del manguito rotador: Su gran movilidad sacrifica estabilidad ósea, convirtiéndola en la articulación que se luxa con mayor frecuencia y en una zona muy propensa a desgarros tendinosos.", f: "—" }
  ],
  "hombro (izq.,der.)": [
    { e: "Hombro (izq.,der.)", o: "Complejos articulares pares situados simétricamente en la parte superolateral derecha e izquierda del tronco superior.", f: "Aseguran el alcance bilateral, la simetría postural de la cintura escapular y el balanceo armónico de ambos brazos durante la marcha." },
    { e: "Importancia clínica", o: "Asimetría postural y capsulitis adhesiva: El ascenso o caída de un hombro puede reflejar escoliosis o contracturas musculares; el «hombro congelado» puede afectar inicialmente un lado y años después el contralateral.", f: "—" }
  ],
  "húmero": [
    { e: "Húmero", o: "Hueso largo más grande y robusto del miembro superior; forma el esqueleto del brazo entre el hombro (cabeza humeral) y el codo (tróclea y capítulo). Presenta el surco radial en su cara posterior.", f: "Soporta las inserciones de los principales músculos del brazo y del hombro, y transmite la fuerza mecánica entre la cintura escapular y el antebrazo." },
    { e: "Importancia clínica", o: "Fractura de la diáfisis humeral: Puede lesionar al nervio radial que rodea el hueso en el surco radial, provocando incapacidad para extender la muñeca y los dedos («mano péndula o caída»).", f: "—" }
  ],
  "índice": [
    { e: "Índice", o: "Segundo dedo de la mano ubicado en el lado radial, entre el pulgar y el dedo medio; cuenta con tres falanges articuladas y gran movilidad independiente.", f: "Indispensable para la pinza de precisión, la manipulación fina de herramientas, la escritura y la exploración táctil de alta discriminación." },
    { e: "Importancia clínica", o: "Tenosinovitis y lesiones traumáticas: Frecuente en heridas laborales por su protagonismo al manipular objetos; su sensibilidad palmar depende del nervio mediano.", f: "—" }
  ],
  "infraaxilar": [
    { e: "Infraaxilar", o: "Zona topográfica lateral del tórax situada inmediatamente por debajo de la axila, sobre los arcos costales laterales (entre las líneas axilar anterior y posterior).", f: "Protege lateralmente la parrilla costal y los pulmones subyacentes; sirve de referencia clínica para la auscultación pulmonar lateral y el drenaje torácico." },
    { e: "Importancia clínica", o: "Dolor pleurítico y accesos quirúrgicos: Zona donde se colocan habitualmente las sondas o tubos de drenaje torácico en casos de neumotórax o derrame pleural.", f: "—" }
  ],
  "inserción deltoides": [
    { e: "Inserción deltoides", o: "Relieve óseo rugoso en forma de «V» situado en la cara lateral del tercio medio de la diáfisis del húmero, donde se fijan las fibras tendinosas convergentes del músculo deltoides.", f: "Actúa como punto de palanca distal para que la contracción del deltoides eleve y abduzca todo el peso del brazo." },
    { e: "Importancia clínica", o: "Dolor referido del hombro: Con mucha frecuencia, el dolor causado por lesiones del manguito rotador o bursitis subacromial se percibe exactamente en la inserción del deltoides.", f: "—" }
  ],
  "muñeca (arriba)": [
    { e: "Muñeca (arriba)", o: "Superficie posterior o dorsal de la muñeca, donde discurren los tendones extensores de la muñeca y los dedos bajo el retináculo extensor, y donde se proyecta la tabaquera anatómica en el lado radial.", f: "Permite la extensión de la muñeca y la apertura completa de los dedos; la cápsula dorsal estabiliza los huesos del carpo." },
    { e: "Importancia clínica", o: "Quiste sinovial (ganglión dorsal): Es el lugar más común de aparición de estos quistes benignos llenos de líquido articular, visibles como un bulto blando o firme al flexionar la muñeca.", f: "—" }
  ],
  "muñeca (izq.,der.)": [
    { e: "Muñeca (izq.,der.)", o: "Complejos articulares radiocarpianos pares ubicados en el extremo distal de ambos antebrazos.", f: "Posibilitan la coordinación bimanual fina, la simetría en la toma de pulso y la estabilidad de ambas manos durante el trabajo manual." },
    { e: "Importancia clínica", o: "Artritis reumatoide: Enfermedad inflamatoria que típicamente afecta las muñecas de manera bilateral y simétrica, provocando rigidez matutina y deformidad progresiva.", f: "—" }
  ],
  "nudo braquial": [
    { e: "Nudo braquial", o: "Término topográfico/descriptivo utilizado en biomagnetismo y anatomía funcional para referirse a la convergencia y entrecruzamiento principal del plexo braquial en la transición entre la base del cuello, la clavícula y la axila.", f: "Reúne y redistribuye las fibras nerviosas motoras y sensitivas provenientes de la médula cervical (C5–T1) antes de formar los nervios periféricos del brazo." },
    { e: "Importancia clínica", o: "Compresión neurovascular: Puntos de tensión o atrapamiento en esta zona (como en el síndrome del opérculo torácico) producen hormigueo, frialdad o debilidad irradiada hacia todo el brazo y los dedos.", f: "—" }
  ],
  "palma (der)": [
    { e: "Palma (der)", o: "Superficie anterior de la mano derecha, conformada por los músculos intrínsecos, arcos arteriales palmares y terminaciones de los nervios mediano y cubital derechos.", f: "En la mayoría de la población (diestros), concentra la mayor destreza motora fina, fuerza de escritura y manipulación de herramientas." },
    { e: "Importancia clínica", o: "Eritema palmar y sobreuso: El enrojecimiento bilateral o unilateral de las palmas puede reflejar cambios hormonales o hepáticos; en la mano derecha son más frecuentes las lesiones por esfuerzo repetitivo.", f: "—" }
  ],
  "palma (izq)": [
    { e: "Palma (izq)", o: "Superficie anterior de la mano izquierda, estructuralmente simétrica a la derecha y rica en terminaciones sensitivas táctiles y sudoríparas.", f: "Brinda soporte, estabilidad y agarre complementario en tareas bimanuales (o función dominante en personas zurdas)." },
    { e: "Importancia clínica", o: "Sensibilidad diagnóstica: El hormigueo o pérdida de fuerza en la palma izquierda debe evaluarse diferenciando causas locales (túnel carpiano, cuello) frente a dolor irradiado de origen torácico si se acompaña de opresión en el pecho.", f: "—" }
  ],
  "palma mano": [
    { e: "Palma mano", o: "Conjunto anatómico anterior de la mano que incluye el esqueleto metacarpiano, los arcos arteriales superficial y profundo, los tendones flexores y los músculos intrínsecos (lumbricales e interóseos).", f: "Permite conformar la concavidad de la mano para sostener líquidos, realizar agarres cilíndricos o esféricos y ejecutar movimientos finos de los dedos." },
    { e: "Importancia clínica", o: "Infecciones de espacios palmares: Debido a los tabiques fibrosos cerrados, una infección punzante profunda en la palma puede extenderse rápidamente a través de las vainas tendinosas.", f: "—" }
  ],
  "plexo axilar": [
    { e: "Plexo axilar", o: "Porción del plexo braquial que atraviesa la profundidad de la fosa axilar, rodeando estrechamente a la arteria axilar donde se organiza en fascículos (lateral, medial y posterior) antes de emitir los nervios terminales del brazo.", f: "Da origen a los principales nervios que controlan la sensibilidad y el movimiento de todo el brazo, antebrazo y mano: mediano, cubital, radial, musculocutáneo y axilar." },
    { e: "Importancia clínica", o: "Bloqueo axilar: Es un sitio clásico de anestesia regional para cirugías de antebrazo y mano; también es vulnerable en traumatismos o compresión prolongada con muletas mal ajustadas.", f: "—" }
  ],
  "plexo braquial": [
    { e: "Plexo braquial", o: "Compleja red nerviosa formada por la unión de las ramas anteriores de las raíces espinales C5, C6, C7, C8 y T1, que se extiende desde la base lateral del cuello, pasa por detrás de la clavícula y atraviesa la axila hacia el brazo.", f: "Es la única fuente de inervación motora y sensitiva de prácticamente todo el miembro superior (hombro, brazo, antebrazo y mano)." },
    { e: "Importancia clínica", o: "Lesiones del plexo braquial: Tracciones bruscas del brazo o traumatismos obstétricos pueden provocar parálisis parciales del brazo (como la parálisis de Erb-Duchenne en C5–C6 o de Klumpke en C8–T1).", f: "—" }
  ],
  "plexo muñeca": [
    { e: "Plexo muñeca", o: "Término topográfico que refiere a la convergencia de las ramas terminales nerviosas (nervio mediano en el túnel carpiano, nervio cubital en el canal de Guyon y ramas superficiales del nervio radial) junto con los vasos radial y cubital al cruzar la muñeca haci…", f: "Conduce las órdenes motoras finas hacia los músculos intrínsecos de la mano y recoge toda la sensibilidad táctil, térmica y dolorosa de los dedos y la palma." },
    { e: "Importancia clínica", o: "Atrapamientos nerviosos: La compresión en el túnel carpiano (nervio mediano) o en el canal de Guyon (nervio cubital) genera hormigueo, dolor nocturno y pérdida de destreza digital.", f: "—" }
  ],
  "pulgar": [
    { e: "Pulgar", o: "Primer dedo de la mano, situado en posición lateral (radial). A diferencia de los demás dedos, solo posee dos falanges (proximal y distal) y una articulación en silla de montar en su base (trapeciometacarpiana).", f: "Es capaz de realizar el movimiento de oposición (tocar la punta de los otros dedos), lo que otorga a la mano humana aproximadamente el 40–50 % de su capacidad funcional total." },
    { e: "Importancia clínica", o: "Rizartrosis y tenosinovitis de De Quervain: El desgaste articular en la base del pulgar y la inflamación de sus tendones son causas muy frecuentes de dolor en la muñeca y dificultad para abrir frascos o escribir.", f: "—" }
  ],
  "pulso radial": [
    { e: "Pulso radial", o: "Punto arterial superficial situado en la cara anterior y lateral (lado del pulgar) de la muñeca, en el llamado canal del pulso entre el tendón del músculo braquiorradial y el flexor radial del carpo.", f: "Permite evaluar de manera rápida y no invasiva la frecuencia cardíaca, el ritmo y la calidad de la perfusión arterial periférica." },
    { e: "Importancia clínica", o: "Signo vital clínico: Es el sitio más utilizado en medicina para tomar el pulso en pacientes conscientes y para realizar la extracción de sangre para gasometría arterial.", f: "—" }
  ],
  "radio": [
    { e: "Radio", o: "Hueso largo situado en el lado lateral (externo, del lado del pulgar) del antebrazo, paralelo al cúbito. Su extremo proximal (cabeza radial) se articula con el húmero y su extremo distal, más ancho, forma la mayor parte de la articulación de la muñeca.", f: "Gira alrededor del cúbito para permitir la pronación y supinación de la mano y soporta cerca del 80 % de la carga mecánica transmitida desde la muñeca hacia el brazo." },
    { e: "Importancia clínica", o: "Fractura de radio distal (fractura de Colles): Es una de las fracturas más comunes en seres humanos, especialmente al apoyar la mano extendida durante una caída.", f: "—" }
  ],
  "retroaxilar": [
    { e: "Retroaxilar", o: "Zona topográfica situada en la parte posterior de la axila, delimitada por los músculos dorsal ancho, redondo mayor y subescapular, en relación con el borde lateral de la escápula.", f: "Forma el soporte muscular posterior del hombro y la axila, permitiendo la extensión, aducción y rotación interna del brazo (movimiento de llevar el brazo hacia atrás)." },
    { e: "Importancia clínica", o: "Contracturas y ganglios posteriores: Zona frecuente de puntos gatillo miofasciales por esfuerzo de tracción o postura; también puede albergar linfadenopatías posteriores.", f: "—" }
  ],
  "supraespinoso": [
    { e: "Supraespinoso", o: "Músculo profundo del manguito rotador alojado en la fosa supraespinosa (por encima de la espina de la escápula). Su tendón pasa por debajo del acromion para insertarse en la parte superior del troquíter del húmero.", f: "Inicia la abducción (elevación lateral) del brazo (primeros 15–30 grados) y mantiene centrada y estable la cabeza del húmero dentro de la cavidad glenoidea." },
    { e: "Importancia clínica", o: "Lesión más común del manguito rotador: Por su paso estrecho bajo el acromion y una zona de escasa irrigación, es el tendón del hombro que con más frecuencia sufre tendinitis, pinzamiento o roturas.", f: "—" }
  ],
  "tendón triceps": [
    { e: "Tendón triceps", o: "Fuerte y gruesa banda tendinosa situada en la cara posterior del codo, formada por la unión de las tres cabezas del músculo tríceps braquial, que se inserta firmemente en la parte posterior y superior del olécranon del cúbito.", f: "Transmite la fuerza del tríceps para ejecutar la extensión del codo (estirar el brazo) y estabiliza el codo durante ejercicios de empuje." },
    { e: "Importancia clínica", o: "Tendinitis tricipital y rotura: El sobreuso deportivo (levantamiento de pesas, lanzamientos) causa dolor posterior en el codo; una rotura completa impide extender el antebrazo contra gravedad.", f: "—" }
  ],
  "7ma. costilla": [
    { e: "7ma. costilla", o: "Es la última de las costillas verdaderas (vertebroesternales). Se articula por detrás con la vértebra T7 y por delante se une directamente al borde inferior del cuerpo del esternón mediante su propio cartílago costal.", f: "Contribuye a la protección inferior del corazón y de las bases pulmonares, y forma parte del borde superior del arco costal que resguarda el hígado y el estómago." },
    { e: "Importancia clínica", o: "Referencia clínica y fracturas: Su ángulo inferior suele coincidir topográficamente con el ángulo inferior de la escápula; es una zona frecuente de dolor en la costocondritis.", f: "—" }
  ],
  "aorta": [
    { e: "Aorta", o: "Es la arteria más grande del cuerpo humano. Nace del ventrículo izquierdo del corazón, asciende formando la aorta ascendente, se curva hacia la izquierda y atrás en el arco (cayado) aórtico y desciende por el mediastino posterior como aorta torácica antes de a…", f: "Distribuye toda la sangre oxigenada bombeada por el corazón hacia el resto del organismo (coronarias, cerebro, brazos, órganos torácicos, abdominales y piernas)." },
    { e: "Importancia clínica", o: "Aneurisma y disección aórtica: La dilatación anormal o el desgarro de la pared aórtica (especialmente por hipertensión crónica) es una emergencia cardiovascular grave.", f: "—" }
  ],
  "apófisis xifoides": [
    { e: "Apófisis xifoides", o: "Pequeña porción inferior, plana y puntiaguda (inicialmente cartilaginosa y que suele osificarse en la edad adulta) situada en el extremo distal del esternón, en el centro del ángulo infraesternal («boca del estómago»).", f: "Sirve de sitio de inserción para músculos de la pared abdominal (recto del abdomen), la línea alba y fibras anteriores del diafragma." },
    { e: "Importancia clínica", o: "Reanimación cardiopulmonar (RCP): Es una referencia anatómica crítica; las compresiones torácicas deben aplicarse por encima de ella para evitar fracturarla o lesionar el hígado subyacente.", f: "—" }
  ],
  "borde costal(der.)": [
    { e: "Borde costal(der.)", o: "Arco cartilaginoso inferior de la parrilla costal derecha formado por la unión de los cartílagos costales de las costillas 7.ª a 10.ª, que delimita el paso entre el tórax y el hipocondrio derecho.", f: "Protege mecánicamente al lóbulo derecho del hígado y a la vesícula biliar, además de brindar anclaje al diafragma y a los músculos abdominales." },
    { e: "Importancia clínica", o: "Signo de Murphy: El dolor intenso a la palpación profunda justo debajo del borde costal derecho al inspirar es clásico de la colecistitis aguda (inflamación de la vesícula biliar).", f: "—" }
  ],
  "botón aórtico": [
    { e: "Botón aórtico", o: "Prominencia redondeada visible en el contorno superior izquierdo de la silueta cardíaca en una radiografía de tórax, correspondiente a la curva posterior y lateral del arco (cayado) de la aorta antes de descender.", f: "Representa el cambio de dirección anatómico de la aorta para irrigar la mitad inferior del cuerpo." },
    { e: "Importancia clínica", o: "Calcificación y dilatación: Un botón aórtico prominente o calcificado en la radiografía suele asociarse con envejecimiento vascular, aterosclerosis o hipertensión arterial crónica.", f: "—" }
  ],
  "bronquio (der.)": [
    { e: "Bronquio (der.)", o: "Conducto respiratorio cartilaginoso que nace de la bifurcación de la tráquea y entra en el hilio del pulmón derecho. En comparación con el izquierdo, es más corto, más ancho y más vertical.", f: "Conduce el aire inspirado desde la tráquea hacia los tres lóbulos del pulmón derecho (superior, medio e inferior)." },
    { e: "Importancia clínica", o: "Aspiración de cuerpos extraños: Por ser más ancho y vertical, los objetos o líquidos aspirados accidentalmente se alojan con mucha mayor frecuencia en el bronquio derecho.", f: "—" }
  ],
  "carina": [
    { e: "Carina", o: "Cresta cartilaginosa en forma de quilla situada en el interior del extremo inferior de la tráquea (a la altura de la vértebra T4–T5 o ángulo esternal de Louis), exactamente en el punto donde se divide en los bronquios principales derecho e izquierdo.", f: "Divide el flujo aéreo hacia ambos pulmones y posee una altísima densidad de receptores sensitivos que desencadenan el reflejo de la tos ante cualquier irritante o cuerpo extraño." },
    { e: "Importancia clínica", o: "Referencia en broncoscopia e intubación: Permite confirmar la correcta posición del tubo endotraqueal y orientar la exploración endoscópica; su ensanchamiento suele indicar adenopatías o masas mediastínicas.", f: "—" }
  ],
  "clavícula media": [
    { e: "Clavícula media", o: "Porción central en forma de «S» suave de la clavícula, ubicada horizontalmente en la parte superior del pecho y la base del cuello, entre el extremo esternal (medial) y el extremo acromial (lateral).", f: "Actúa como puntal óseo que mantiene el hombro separado del tronco y transmite las fuerzas mecánicas desde el brazo hacia el esqueleto axial." },
    { e: "Importancia clínica", o: "Fractura más común de la clavícula: Alrededor del 75–80 % de las fracturas claviculares ocurren en su tercio medio, generalmente tras una caída sobre el hombro o con el brazo extendido.", f: "—" }
  ],
  "condral": [
    { e: "Condral", o: "Bandas de cartílago hialino elástico situadas en la parte anterior del tórax que conectan los extremos anteriores de las costillas con el esternón (costillas 1–7) o entre sí formando el reborde costal (costillas 8–10).", f: "Otorgan elasticidad y flexibilidad a la caja torácica para permitir su expansión y retracción durante cada respiración." },
    { e: "Importancia clínica", o: "Costocondritis (síndrome de Tietze): Inflamación dolorosa de la unión entre la costilla y el cartílago costal, causa muy frecuente de dolor torácico anterior que se reproduce al presionar el pecho.", f: "—" }
  ],
  "conducto lactófilo": [
    { e: "Conducto lactófilo", o: "Red de conductos tubulares ramificados en el interior de la glándula mamaria (en la cara anterior del tórax sobre el músculo pectoral mayor), que convergen desde los lóbulos mamarios hacia el pezón.", f: "Transportan la leche materna desde los alvéolos secretores hacia el seno galactóforo y el exterior del pezón durante la lactancia." },
    { e: "Importancia clínica", o: "Mastitis y ectasia ductal: La obstrucción o infección de estos conductos produce dolor, enrojecimiento e inflamación mamaria; también son el sitio de origen más frecuente de los carcinomas ductales.", f: "—" }
  ],
  "coronario": [
    { e: "Coronario", o: "Conjunto arterial y venoso que forma una «corona» alrededor del corazón en el surco auriculoventricular y los surcos interventriculares.", f: "Asegura la perfusión metabólica continua del miocardio y el drenaje venoso hacia el seno coronario y la aurícula derecha." },
    { e: "Importancia clínica", o: "Angiografía y cateterismo: El estudio de los vasos coronarios permite diagnosticar y tratar obstrucciones mediante *stents(angioplastia) o cirugía de derivación (*bypass*).", f: "—" }
  ],
  "espina del omóplato": [
    { e: "Espina del omóplato", o: "Cresta ósea prominente y transversal situada en la cara posterior de la escápula (omóplato) en la espalda alta. Se extiende medialmente desde el borde interno escapular y se ensancha lateralmente para formar el acromion.", f: "Divide la cara posterior de la escápula en las fosas supraespinosa e infraespinosa, y sirve de inserción firme para los músculos trapecio y deltoides posterior." },
    { e: "Importancia clínica", o: "Referencia postural y escapular: Fácilmente palpable bajo la piel; ayuda a localizar el nivel vertebral torácico T3 y sirve de guía para evaluar la simetría de los hombros.", f: "—" }
  ],
  "esternón (timo)": [
    { e: "Esternón (timo)", o: "Región retroesternal situada inmediatamente por detrás del manubrio y la porción superior del cuerpo del esternón, en el mediastino anterior y superior, donde se proyecta la glándula timo.", f: "El esternón ofrece una barrera ósea protectora frontal para el tejido linfoide tímico, fundamental para la maduración inmunitaria en la infancia." },
    { e: "Importancia clínica", o: "Patología retroesternal: Masas o aumentos de tamaño del timo (*timomaso hiperplasia tímica) pueden manifestarse detrás del esternón con tos, presión torácica o síntomas autoinmunes (como miastenia gravis).", f: "—" }
  ],
  "frente pulmones": [
    { e: "Frente pulmones", o: "Proyección anatómica de la cara anterior de ambos pulmones sobre la pared frontal del tórax, extendiéndose desde unos 2–3 cm por encima de las clavículas (vértices pulmonares) hasta la 6.ª costilla en la línea medioclavicular.", f: "Representa la zona donde los lóbulos superiores (y el lóbulo medio en el lado derecho) realizan la ventilación anterior del pecho." },
    { e: "Importancia clínica", o: "Auscultación pulmonar anterior: Permite evaluar ruidos respiratorios, sibilancias o crepitantes en los lóbulos superiores y medio durante el examen físico.", f: "—" }
  ],
  "mango esternón": [
    { e: "Mango esternón", o: "Porción superior, ancha y trapezoidal del esternón, situada en la base anterior del cuello y parte alta del pecho. Presenta la escotadura yugular arriba y se articula con ambas clavículas y la 1.ª costilla.", f: "Protege los grandes vasos del mediastino superior (arco aórtico y vena cava superior) y une el esqueleto de los brazos (cintura escapular) al tórax." },
    { e: "Importancia clínica", o: "Ángulo esternal (de Louis): Su unión con el cuerpo del esternón forma un reborde palpable clave para contar costillas (marca exactamente la 2.ª costilla).", f: "—" }
  ],
  "pecho": [
    { e: "Pecho", o: "Superficie anterior de la parte superior del tronco, comprendida entre las clavículas y el reborde costal inferior, integrada por piel, tejido mamario, músculos pectorales y el esqueleto esternocostal.", f: "Resguarda las vísceras torácicas vitales (corazón y pulmones) y sirve de base anatómica para la glándula mamaria y la musculatura del hombro." },
    { e: "Importancia clínica", o: "Dolor torácico: Síntoma de alarma prioritario en medicina que exige diferenciar entre causas cardiovasculares (infarto), pulmonares (embolia, neumonía), digestivas (reflujo) o musculoesqueléticas.", f: "—" }
  ],
  "pectoral (der./izq.)": [
    { e: "Pectoral (der./izq.)", o: "Par de regiones musculares simétricas ubicadas a cada lado de la línea media esternal en la cara anterior del tórax.", f: "Aseguran el equilibrio de fuerza y postura entre ambos brazos y la estabilidad frontal de la caja torácica." },
    { e: "Importancia clínica", o: "Asimetría muscular o dolor unilateral: Diferencias marcadas en volumen pueden asociarse a uso dominante, lesiones tendinosas o síndrome de Poland (ausencia congénita rara).", f: "—" }
  ],
  "pectoral mayor": [
    { e: "Pectoral mayor", o: "Músculo superficial, grueso y en forma de abanico que cubre la mayor parte de la cara anterior superior del pecho. Nace en la clavícula, el esternón y los cartílagos costales (1–6) y converge en el surco intertubercular del húmero.", f: "Ejecuta la aducción (acercar el brazo al cuerpo), la rotación interna y la flexión del hombro (movimiento de empuje o abrazo)." },
    { e: "Importancia clínica", o: "Rotura del tendón pectoral: Lesión característica en halterofilia o ejercicios de press de banca con gran carga; genera dolor agudo, hematoma y pérdida del contorno axilar anterior.", f: "—" }
  ],
  "pezón (der.)": [
    { e: "Pezón (der.)", o: "Prominencia pigmentada rodeada por la areola situada en la cara anterior de la mama derecha (habitualmente proyectada sobre el 4.º espacio intercostal derecho en el adulto). Contiene las aberturas de los conductos lactófilos.", f: "Permite la salida de leche materna durante la lactancia y posee alta densidad de terminaciones nerviosas sensitivas." },
    { e: "Importancia clínica", o: "Signos de alarma mamaria: Cambios recientes como retracción (hundimiento), secreción sanguinolenta o descamación persistente unilateral requieren valoración médica oportuna.", f: "—" }
  ],
  "pleura (der.)": [
    { e: "Pleura (der.)", o: "Saco pleural independiente que envuelve exclusivamente al pulmón derecho dentro del hemitórax derecho.", f: "Garantiza el deslizamiento respiratorio y mantiene la presión negativa necesaria para expandir los tres lóbulos del pulmón derecho." },
    { e: "Importancia clínica", o: "Evaluación unilateral: Un derrame pleural o neumotórax derecho puede coexistir o originarse por procesos pulmonares, cardíacos o incluso hepáticos subyacentes (hidrotórax hepático).", f: "—" }
  ],
  "pulmón (der.)": [
    { e: "Pulmón (der.)", o: "Pulmón alojado en el hemitórax derecho, ligeramente más grande y pesado que el izquierdo, dividido en tres lóbulos (superior, medio e inferior) por las cisuras oblicua y horizontal.", f: "Aporta aproximadamente el 55 % de la capacidad respiratoria total y realiza el intercambio gaseoso del lado derecho." },
    { e: "Importancia clínica", o: "Infecciones por aspiración: Debido a la anatomía vertical del bronquio principal derecho, las neumonías por aspiración suelen presentarse con mayor frecuencia en el pulmón derecho.", f: "—" }
  ],
  "pulmones": [
    { e: "Pulmones", o: "Par de órganos esenciales que ocupan la mayor parte del volumen interno del tórax, protegidos por la parrilla costal y apoyados sobre las cúpulas del diafragma.", f: "Mantienen de forma ininterrumpida la oxigenación sanguínea de todo el organismo y colaboran en la regulación del equilibrio ácido-base (pH) corporal." },
    { e: "Importancia clínica", o: "Insuficiencia respiratoria: Cualquier afección bilateral grave (edema pulmonar, COVID-19, fibrosis o enfisema) compromete rápidamente los niveles de oxígeno en sangre.", f: "—" }
  ],
  "subclavia": [
    { e: "Subclavia", o: "Grandes vasos pares que pasan horizontalmente por debajo de la clavícula y sobre la primera costilla, comunicando el tórax y el mediastino con la región axilar y el brazo.", f: "La arteria subclavia aporta la sangre oxigenada a todo el miembro superior y a la parte posterior del cerebro (vía arteria vertebral); la vena subclavia retorna la sangre venosa del brazo hacia la vena cava superior." },
    { e: "Importancia clínica", o: "Acceso venoso central y síndrome de robo: La vena subclavia es un sitio frecuente para colocar catéteres centrales; el estrechamiento arterial puede reducir el pulso y la presión arterial del brazo afectado.", f: "—" }
  ],
  "subdiagrafmático": [
    { e: "Subdiagrafmático", o: "Espacio anatómico situado inmediatamente por debajo del músculo diafragma y por encima del hígado, el bazo y el estómago (en la transición toracoabdominal).", f: "Permite el deslizamiento de las vísceras abdominales superiores durante la subida y bajada respiratoria del diafragma." },
    { e: "Importancia clínica", o: "Absceso subfrénico e irritación frénica: Infecciones o líquido bajo el diafragma (por perforación o cirugía abdominal) pueden irritar el nervio frénico causando dolor referido en el hombro o hipo persistente.", f: "—" }
  ],
  "supraescapula": [
    { e: "Supraescapula", o: "Región superior de la espalda ubicada inmediatamente por encima de la espina de la escápula (omóplato), en relación con el músculo supraespinoso, el trapecio superior y el nervio supraescapular.", f: "Proporciona soporte muscular para elevar la escápula e iniciar la elevación lateral del brazo." },
    { e: "Importancia clínica", o: "Tensión cervical y atrapamiento nervioso: Zona clásica de acumulación de estrés muscular («nudos en la parte alta de la espalda»); la compresión del nervio supraescapular debilita la abducción y rotación externa del hombro.", f: "—" }
  ],
  "torso frente": [
    { e: "Torso frente", o: "Conjunto anatómico frontal del tronco superior comprendido desde el cuello y las clavículas hasta el reborde costal inferior, formado por piel, pectorales, esternón, costillas y cartílagos costales.", f: "Brinda protección estructural global a los órganos vitales intratorácicos y participa activamente en la respiración y movilidad de los brazos." },
    { e: "Importancia clínica", o: "Topografía exploratoria: Sirve de mapa para la auscultación cardíaca (focos aórtico, pulmonar, tricuspídeo y mitral), la palpación pulmonar anterior y la colocación de electrodos de electrocardiograma (ECG).", f: "—" }
  ],
  "vena coronaria": [
    { e: "Vena coronaria", o: "Red venosa cardíaca que discurre paralela a las arterias coronarias en la superficie del corazón; la mayoría converge en el seno coronario (en la cara posterior del surco auriculoventricular), que desemboca directamente en la aurícula derecha.", f: "Recoge la sangre desoxigenada que ya nutrió al miocardio para devolverla a la circulación pulmonar y reoxigenarla." },
    { e: "Importancia clínica", o: "Terapia de resincronización cardíaca: El seno coronario es la vía utilizada en cardiología para introducir electrodos de marcapasos especiales hacia el ventrículo izquierdo.", f: "—" }
  ],
  "xifoides": [
    { e: "Xifoides", o: "Extremo inferior, delgado y de forma variable (puntiagudo, bífido o redondeado) del esternón, palpable en la línea media entre ambos rebordes costales.", f: "Sirve de anclaje tendinoso para el diafragma y la línea media de la musculatura abdominal anterior." },
    { e: "Importancia clínica", o: "Xifoidalgia: Inflamación o traumatismo local que provoca dolor punzante en la boca del estómago, a menudo confundido con gastritis o dolor cardíaco.", f: "—" }
  ],
  "cauda equina": [
    { e: "Cauda equina", o: "Haz de raíces nerviosas espinales (lumbares bajas, sacras y coccígeas, desde L2 hasta Co1) que descienden verticalmente dentro del saco dural del conducto vertebral, por debajo del final de la médula espinal (cono medular, habitualmente a nivel de L1–L2).", f: "Conduce las órdenes motoras y la sensibilidad hacia los miembros inferiores, el periné, la vejiga, el recto y los órganos pélvicos." },
    { e: "Importancia clínica", o: "Síndrome de cauda equina: Emergencia neuroquirúrgica causada por una hernia discal masiva, tumor o traumatismo que comprime estas raíces; produce pérdida de sensibilidad en «silla de montar», incontinencia o retención urinaria y debilidad grave en las piernas.", f: "—" }
  ],
  "cola de caballo": [
    { e: "Cola de caballo", o: "Conjunto de raíces nerviosas espinales inferiores que se agrupan dentro del canal lumbar y sacro a partir de L1–L2, recibiendo este nombre por su aspecto de mechón de pelo.", f: "Controla la movilidad y sensibilidad de las piernas y los reflejos de micción, defecación y función sexual." },
    { e: "Importancia clínica", o: "Punción lumbar segura: Como la médula espinal termina arriba de L2, las punciones lumbares se realizan habitualmente entre L3–L4 o L4–L5 porque las raíces de la cola de caballo flotan en el líquido cefalorraquídeo y se apartan fácilmente de la aguja.", f: "—" }
  ],
  "cuadrado": [
    { e: "Cuadrado", o: "Músculo plano y cuadrilátero situado profundamente en la pared posterior del abdomen/espalda baja, entre la cresta ilíaca (abajo), la 12.ª costilla (arriba) y las apófisis transversas de L1–L4.", f: "Estabiliza la columna lumbar y la pelvis, realiza la inclinación lateral del tronco y fija la 12.ª costilla durante la respiración." },
    { e: "Importancia clínica", o: "Lumbalgia mecánica: Es una de las causas más frecuentes de dolor lumbar bajo lateral, a menudo desencadenado por esfuerzos asimétricos, malas posturas o cargar peso.", f: "—" }
  ],
  "cuadrado lumbar": [
    { e: "Cuadrado lumbar", o: "Músculo par profundo del dorso bajo, extendido desde el ligamento iliolumbar y la cresta ilíaca hasta el borde inferior de la última costilla y las vértebras lumbares L1–L4.", f: "Al contraerse ambos lados, extiende la columna lumbar; al contraerse un solo lado, inclina el tronco lateralmente o eleva la cadera (marcha)." },
    { e: "Importancia clínica", o: "Puntos gatillo miofasciales: Su contractura unilateral puede simular una ciática o dolor renal irradiado hacia el glúteo y la cadera.", f: "—" }
  ],
  "dorsal": [
    { e: "Dorsal", o: "Segmento medio de la espalda que comprende las 12 vértebras torácicas (T1–T12), formando una curvatura convexa posterior (cifosis dorsal) y articulándose con los 12 pares de costillas.", f: "Protege la médula espinal torácica, da soporte estructural posterior a la caja torácica (corazón y pulmones) y permite la rotación del tronco." },
    { e: "Importancia clínica", o: "Dorsalgia e hipercifosis: Muy asociada al sedentarismo, posturas encorvadas o fracturas vertebrales por compresión en pacientes con osteoporosis.", f: "—" }
  ],
  "dorsal 1": [
    { e: "Dorsal 1", o: "Primera vértebra torácica, situada en la transición cérvico-torácica justo debajo de C7; se articula con el primer par de costillas.", f: "Da estabilidad a la base del cuello y su raíz nerviosa T1 participa en el plexo braquial, controlando los músculos intrínsecos de la mano y la sensibilidad interna del antebrazo." },
    { e: "Importancia clínica", o: "Síndrome de Pancoast / compresión T1: Tumores en el vértice pulmonar o costillas cervicales pueden afectar T1 causando debilidad en la mano y síndrome de Horner.", f: "—" }
  ],
  "dorsal 10": [
    { e: "Dorsal 10", o: "Décima vértebra torácica, situada en la parte baja de la región dorsal; su nivel coincide por delante con el hiato esofágico del diafragma.", f: "Su raíz T10 es clave en clínica porque su dermatoma sensitivo rodea exactamente el ombligo." },
    { e: "Importancia clínica", o: "Exploración neurológica: Evaluar la sensibilidad en el ombligo permite comprobar rápidamente la integridad del nivel medular T10.", f: "—" }
  ],
  "dorsal 11": [
    { e: "Dorsal 11", o: "Undécima vértebra torácica, situada en la transición hacia la zona lumbar; se articula únicamente con la 11.ª costilla flotante.", f: "Forma parte de la bisagra toracolumbar, absorbiendo fuerzas de flexión y torsión entre el tórax rígido y la región lumbar móvil." },
    { e: "Importancia clínica", o: "Fracturas de la unión toracolumbar: Es una zona de alto estrés biomecánico en caídas de altura o accidentes automovilísticos.", f: "—" }
  ],
  "dorsal 12": [
    { e: "Dorsal 12", o: "Duodécima y última vértebra torácica, situada justo encima de L1; se articula con la 12.ª costilla flotante y coincide con el paso de la aorta abdominal por el diafragma.", f: "Transmite todo el peso del tórax superior hacia la columna lumbar y su raíz T12 (nervio subcostal) inerva la parte baja de la pared abdominal y la piel superior del glúteo." },
    { e: "Importancia clínica", o: "Nivel más común de fractura toracolumbar: Por su posición de transición mecánica, es la vértebra torácica que más se fractura por traumatismos u osteoporosis.", f: "—" }
  ],
  "dorsal 2": [
    { e: "Dorsal 2", o: "Segunda vértebra torácica, ubicada en la parte alta de la espalda entre T1 y T3; se articula con el segundo par de costillas.", f: "Protege la médula espinal alta y su raíz T2 inerva la piel de la axila y la cara interna superior del brazo (nervio intercostobraquial)." },
    { e: "Importancia clínica", o: "Dolor interescapular alto: Frecuente en contracturas del romboides, trapecio o disfunciones posturales cervicales.", f: "—" }
  ],
  "dorsal 2,4": [
    { e: "Dorsal 2,4", o: "Franja vertebral superior de la columna torácica, situada entre los bordes superiores y medios de ambas escápulas.", f: "Sostiene la porción superior de la parrilla costal y emite fibras simpáticas importantes para la regulación del corazón y los pulmones (ganglios torácicos superiores)." },
    { e: "Importancia clínica", o: "Referencia visceral: El dolor referido de origen cardíaco o pulmonar suele proyectarse hacia el segmento dorsal alto T2–T4.", f: "—" }
  ],
  "dorsal 3": [
    { e: "Dorsal 3", o: "Tercera vértebra torácica, situada aproximadamente al mismo nivel horizontal que la espina de la escápula (omóplato).", f: "Contribuye a la mecánica de la pared torácica superior; su dermatoma rodea el tórax a la altura de la parte alta del pecho y axila." },
    { e: "Importancia clínica", o: "Referencia topográfica: Muy utilizada en exploración física para alinear las escápulas y evaluar escoliosis torácica alta.", f: "—" }
  ],
  "dorsal 4,5": [
    { e: "Dorsal 4,5", o: "Unión vertebral media-alta situada entre la 4.ª y 5.ª vértebras torácicas, a nivel del mediastino medio y el origen de los grandes vasos.", f: "Punto clave de transición anatómica torácica que protege la parte posterior de la bifurcación traqueal y los bronquios principales." },
    { e: "Importancia clínica", o: "Síndrome de T4: Disfunción mecánica o compresión de esta zona que puede producir dolor torácico posterior, parestesias o malestar irradiado hacia el pecho o brazos.", f: "—" }
  ],
  "dorsal 6": [
    { e: "Dorsal 6", o: "Sexta vértebra torácica, situada en la mitad media de la región dorsal, ligeramente por encima del ángulo inferior de la escápula.", f: "Su raíz T6 inerva músculos intercostales y su dermatoma rodea la base del pecho cerca de la apófisis xifoides." },
    { e: "Importancia clínica", o: "Disreflexia autonómica: En pacientes con lesión medular en T6 o superior, estímulos dolorosos bajos (como una vejiga llena) pueden desencadenar crisis hipertensivas graves.", f: "—" }
  ],
  "dorsal 7": [
    { e: "Dorsal 7", o: "Séptima vértebra torácica, situada en la espalda media; coincide horizontalmente con el ángulo inferior de la escápula (omóplato).", f: "Referencia anatómica y mecánica central de la cifosis torácica; protege el mediastino posterior y la aorta torácica descendente." },
    { e: "Importancia clínica", o: "Osteoporosis y compresión: Junto con T8 y T12, es una de las zonas donde ocurren con más frecuencia fracturas vertebrales en cuña por debilidad ósea.", f: "—" }
  ],
  "dorsal 8": [
    { e: "Dorsal 8", o: "Octava vértebra torácica, situada debajo de T7; coincide por delante con el paso de la vena cava inferior a través del diafragma.", f: "Da soporte a las costillas falsas (8.ª costilla) y emite inervación segmentaria hacia la pared abdominal superior." },
    { e: "Importancia clínica", o: "Neuralgia intercostal: La irritación de la raíz T8 o su nervio intercostal provoca dolor en banda alrededor de las costillas medias.", f: "—" }
  ],
  "dorsal 9": [
    { e: "Dorsal 9", o: "Novena vértebra torácica, ubicada en la región dorsal baja; coincide aproximadamente con el plano del extremo inferior del esternón (apófisis xifoides).", f: "Contribuye al sostén de la parrilla costal baja y a la protección posterior del hígado, estómago y bazo." },
    { e: "Importancia clínica", o: "Dolor toracoabdominal: Las alteraciones de la raíz T9 pueden irradiar dolor hacia el epigastrio, confundiéndose a veces con molestias gástricas.", f: "—" }
  ],
  "dorso": [
    { e: "Dorso", o: "Superficie posterior completa del tronco, extendida desde la base del cuello hasta los glúteos, integrada por la columna vertebral, las escápulas, las costillas posteriores y capas profundas y superficiales de músculos (trapecio, dorsal ancho,…", f: "Mantiene la postura erguida, protege la médula espinal y las vísceras desde atrás, y permite los movimientos de extensión, flexión y rotación del tronco y brazos." },
    { e: "Importancia clínica", o: "Dolor de espalda: Una de las principales causas de consulta médica y discapacidad laboral en todo el mundo, habitualmente de origen postural, muscular o discal.", f: "—" }
  ],
  "latisimus": [
    { e: "Latisimus", o: "Es el músculo más ancho de la espalda; nace en la apófisis espinosa de T7–L5, la fascia toracolumbar y la cresta ilíaca, y converge en un tendón plano que se inserta en el húmero (surco intertubercular).", f: "Ejecuta la extensión, aducción y rotación interna del brazo (movimientos de jalar, trepar o nadar), además de ayudar en la estabilización lumbar y la espiración forzada (tos)." },
    { e: "Importancia clínica", o: "Contractura y colgajos reconstructivos: Frecuente en deportistas de natación o escalada; en cirugía reconstructiva se utiliza con éxito para reconstruir la mama tras mastectomía.", f: "—" }
  ],
  "lumbar": [
    { e: "Lumbar", o: "Segmento inferior de la espalda situado entre la parrilla costal y el sacro, compuesto por 5 vértebras lumbares grandes y robustas (L1–L5) que forman una curvatura cóncava posterior (lordosis lumbar).", f: "Soporta la mayor parte del peso corporal superior y absorbe las cargas mecánicas durante la marcha, el levantamiento de objetos y la postura erguida." },
    { e: "Importancia clínica", o: "Lumbalgia y hernias discales: Es la región de la columna que más se degenera y lesiona debido al alto peso y movilidad que soporta.", f: "—" }
  ],
  "lumbar 1": [
    { e: "Lumbar 1", o: "Primera vértebra lumbar, situada justo debajo de T12 en la transición toracolumbar. En la mayoría de los adultos, la médula espinal termina (cono medular) a nivel de L1–L2.", f: "Da soporte de carga inicial a la región lumbar; su raíz L1 contribuye a los nervios iliohipogástrico e ilioinguinal (sensibilidad de la ingle y parte baja del abdomen)." },
    { e: "Importancia clínica", o: "Fractura toracolumbar: Zona susceptible a fracturas por compresión en traumatismos axiales o caídas.", f: "—" }
  ],
  "lumbar 1 ó 2": [
    { e: "Lumbar 1 ó 2", o: "Espacio intervertebral y segmento alto de la columna lumbar donde culmina el cono medular de la médula espinal y se origina la cauda equina.", f: "Marca la frontera anatómica crítica entre la médula espinal propiamente dicha y las raíces nerviosas libres inferiores." },
    { e: "Importancia clínica", o: "Límite de punción lumbar: Las punciones diagnósticas o anestesias epidurales/raquídeas se realizan por debajo de L1–L2 para no lesionar la médula espinal.", f: "—" }
  ],
  "lumbar 2": [
    { e: "Lumbar 2", o: "Segunda vértebra lumbar, localizada en la parte alta-media de la zona lumbar.", f: "Su raíz L2 inerva los músculos flexores de la cadera (psoas ilíaco) y recoge la sensibilidad de la cara anterior superior del muslo." },
    { e: "Importancia clínica", o: "Radiculopatía L2: Su compresión produce debilidad al levantar la rodilla hacia el pecho y dolor o entumecimiento en el muslo anterior alto.", f: "—" }
  ],
  "lumbar 3": [
    { e: "Lumbar 3", o: "Tercera vértebra lumbar, ubicada en el centro de la curvatura lordótica lumbar.", f: "Su raíz L3 contribuye a la fuerza del cuádriceps (extender la rodilla) y la sensibilidad de la cara anteromedial del muslo y la rodilla." },
    { e: "Importancia clínica", o: "Hernia discal L2–L3 / L3–L4: Puede disminuir el reflejo rotuliano y provocar dolor irradiado hacia la parte frontal de la rodilla.", f: "—" }
  ],
  "lumbar 5": [
    { e: "Lumbar 5", o: "Quinta y última vértebra lumbar; es la más grande y robusta de todas las vértebras móviles y se articula abajo con el sacro (unión lumbosacra L5–S1).", f: "Transfiere todo el peso del tronco a la pelvis; su raíz L5 controla la extensión del dedo gordo del pie y la sensibilidad del dorso del pie y cara lateral de la pantorrilla." },
    { e: "Importancia clínica", o: "Hernia discal L5–S1: Nivel más común de ciática crónica; provoca dolor que baja por la nalga y la parte posterior/lateral de la pierna hasta el pie.", f: "—" }
  ],
  "lumbares 1": [
    { e: "Lumbares 1", o: "Referencia anatómica a la primera vértebra lumbar (L1) como inicio del bloque vertebral de carga abdominal baja.", f: "Marca el soporte superior de la lordosis lumbar y la protección distal del cono medular." },
    { e: "Importancia clínica", o: "Seguimiento biomecánico: Evaluada en radiografías y resonancias de columna para valorar alineación y estabilidad toracolumbar.", f: "—" }
  ],
  "paravertebral": [
    { e: "Paravertebral", o: "Grupo de músculos largos y profundos dispuestos simétricamente a ambos lados de las apófisis espinosas a lo largo de toda la columna vertebral, desde el cuello hasta el sacro (incluyendo los erectores espinales).", f: "Mantienen la columna erguida contra la gravedad, estabilizan cada vértebra durante el movimiento y permiten la extensión e inclinación lateral del tronco." },
    { e: "Importancia clínica", o: "Contractura paravertebral: Es el mecanismo reflejo de defensa más común ante el estrés postural o hernias discales, causando rigidez y dolor en banda a los lados de la columna.", f: "—" }
  ],
  "plexo dorsal": [
    { e: "Plexo dorsal", o: "Término topográfico/funcional que designa la red de ramos dorsales de los nervios espinales torácicos y las cadenas simpáticas paravertebrales que recorren la cara posterior de la columna dorsal.", f: "Inerva motoramente los músculos paravertebrales dorsales y sensitivamente la piel de la espalda media, además de coordinar reflejos autonómicos torácicos." },
    { e: "Importancia clínica", o: "Dolor neuropático dorsal: La compresión o inflamación en estos ramos nerviosos produce ardor, hormigueo o hipersensibilidad cutánea en la espalda media.", f: "—" }
  ],
  "plexo lumbar": [
    { e: "Plexo lumbar", o: "Red nerviosa profunda formada por las ramas anteriores de las raíces espinales L1 a L4 (con aporte de T12), alojada dentro del espesor del músculo psoas mayor en la parte posterior del abdomen/región lumbar.", f: "Da origen a los principales nervios del muslo anterior y medial, destacando el nervio femoral (cuádriceps) y el nervio obturador (aductores), además de nervios sensitivos inguinales." },
    { e: "Importancia clínica", o: "Plexopatía lumbar: Lesiones o hematomas en el músculo psoas pueden comprimir el plexo causando debilidad para extender la rodilla y dolor en la ingle y muslo anterior.", f: "—" }
  ],
  "anexo": [
    { e: "Anexo", o: "Conjunto de estructuras pares situadas a cada lado del útero dentro de la cavidad pélvica femenina, que comprende principalmente el ovario, la trompa de Falopio y sus ligamentos de sostén (ligamento ancho, mesovario y mesosalpinx).", f: "Responsables de la producción de óvulos y hormonas sexuales femeninas, así como de la captación del óvulo y el transporte hacia el útero para la fecundación." },
    { e: "Importancia clínica", o: "Anexitis (Enfermedad Pélvica Inflamatoria) y quistes: Las infecciones ascendentes pueden inflamar los anexos causando dolor pélvico bajo y riesgo de infertilidad o embarazo ectópico.", f: "—" }
  ],
  "art. sacroiliaca": [
    { e: "Art. sacroiliaca", o: "Articulación par, fuerte y de movilidad muy limitada que une las caras laterales del hueso sacro con ambos huesos ilíacos de la pelvis, reforzada por potentes ligamentos sacroilíacos.", f: "Transmite el peso y las fuerzas mecánicas desde la columna vertebral superior hacia la pelvis y las extremidades inferiores, actuando como amortiguador al caminar." },
    { e: "Importancia clínica", o: "Sacroileítis: Su inflamación o disfunción produce dolor profundo en la parte baja de la espalda y glúteo, pudiendo irradiarse hacia el muslo y confundirse con ciática.", f: "—" }
  ],
  "conducto deferente": [
    { e: "Conducto deferente", o: "Tubo muscular grueso y par (de unos 45 cm de largo) que asciende desde la cola del epidídimo en el escroto, atraviesa el conducto inguinal hacia la pelvis, rodea la vejiga y se une al conducto de la vesícula seminal para formar el conducto eyaculador.", f: "Transporta activamente los espermatozoides desde el epidídimo hasta la uretra prostática durante la eyaculación mediante contracciones peristálticas rápidas." },
    { e: "Importancia clínica", o: "Vasectomía: Procedimiento quirúrgico anticonceptivo definitivo que consiste en cortar y sellar ambos conductos deferentes para impedir el paso de espermatozoides.", f: "—" }
  ],
  "conducto eferente": [
    { e: "Conducto eferente", o: "Conjunto de 10 a 15 pequeños túbulos sinuosos situados en el interior de la parte superior del testículo que conectan la red testicular (rete testis) con la cabeza del epidídimo.", f: "Conducen los espermatozoides recién producidos hacia el epidídimo mediante cilios y contracciones musculares suaves, mientras reabsorben gran parte del líquido testicular." },
    { e: "Importancia clínica", o: "Obstrucción y quistes: La obstrucción en esta zona microscópica puede ser causa de azoospermia obstructiva (infertilidad masculina) o formación de espermatoceles.", f: "—" }
  ],
  "cresta iliaca (der./izq.)": [
    { e: "Cresta iliaca (der./izq.)", o: "Par de rebordes óseos superiores situados simétricamente en los flancos derecho e izquierdo de la cintura pélvica.", f: "Proporcionan simetría estructural a la pelvis y anclaje bilateral a la musculatura del tronco y la cadera." },
    { e: "Importancia clínica", o: "Dismetría pélvica: Evaluar la altura comparativa de ambas crestas ilíacas ayuda a detectar diferencias en la longitud de las piernas, inclinaciones pélvicas o escoliosis.", f: "—" }
  ],
  "cresta iliaca anterosuperior": [
    { e: "Cresta iliaca anterosuperior", o: "Prominencia ósea anterior y palpable en el extremo frontal de la cresta ilíaca, a los lados de la parte baja del abdomen.", f: "Punto de inserción del ligamento inguinal y de los músculos sartorio y tensor de la fascia lata, fundamentales para la flexión de la cadera." },
    { e: "Importancia clínica", o: "Medición de extremidades y meralgia parestésica: Referencia para medir la longitud real de las piernas; la compresión del nervio femorocutáneo lateral junto a ella produce ardor o entumecimiento en el muslo externo.", f: "—" }
  ],
  "cresta ilíaca anterosuperior": [
    { e: "Cresta ilíaca anterosuperior", o: "Relieve óseo anterolateral del hueso ilíaco donde termina anteriormente la cresta ilíaca, fácilmente identificable en la exploración de la cadera.", f: "Actúa como pilar anterior de la pelvis ósea y anclaje ligamentoso inguinal." },
    { e: "Importancia clínica", o: "Avulsión deportiva: En adolescentes atletas (corredores o futbolistas), la contracción brusca del sartorio puede arrancar este fragmento óseo.", f: "—" }
  ],
  "cresta isquiática (der./izq.)": [
    { e: "Cresta isquiática (der./izq.)", o: "Par de prominencias óseas rugosas y redondeadas situadas en la parte más inferior y posterior de cada hueso isquion (lo que comúnmente se siente bajo los glúteos al sentarse).", f: "Soportan todo el peso del tronco al estar sentado y sirven de origen a los potentes músculos isquiotibiales (parte posterior del muslo)." },
    { e: "Importancia clínica", o: "Bursitis isquiática («trasero de tejedor»): La presión prolongada en superficies duras o el sobreuso en corredores inflama la bursa o los tendones isquiotibiales en este punto.", f: "—" }
  ],
  "cuerpo cavernoso": [
    { e: "Cuerpo cavernoso", o: "Par de cilindros de tejido eréctil esponjoso situados en la parte dorsal y lateral del pene (y en menor tamaño formando el cuerpo interno del clítoris), envueltos por una membrana fibrosa resistente llamada *túnica albugínea*.", f: "Durante la excitación sexual, sus espacios sinusoidales se llenan de sangre arterial a presión, produciendo la erección y rigidez." },
    { e: "Importancia clínica", o: "Disfunción eréctil y enfermedad de Peyronie: Alteraciones vasculares impiden su llenado normal; la fibrosis de la túnica albugínea genera curvaturas dolorosas del pene.", f: "—" }
  ],
  "epidimo": [
    { e: "Epidimo", o: "Conducto enrollado muy fino (de unos 6 metros desplegado) en forma de coma, adherido al borde posterior y superior de cada testículo dentro del escroto. Se divide en cabeza, cuerpo y cola.", f: "Permite la maduración, adquisición de movilidad y almacenamiento de los espermatozoides antes de pasar al conducto deferente." },
    { e: "Importancia clínica", o: "Epididimitis: Inflamación habitualmente bacteriana que produce dolor intenso, hinchazón y enrojecimiento en la parte posterior del escroto.", f: "—" }
  ],
  "esfínter uretral": [
    { e: "Esfínter uretral", o: "Anillos musculares que rodean la uretra a la salida de la vejiga: el esfínter interno (músculo liso involuntario en el cuello vesical) y el esfínter externo (músculo esquelético voluntario integrado en el suelo pélvico).", f: "Mantienen cerrada la uretra para garantizar la continencia urinaria y se relajan coordinadamente durante la micción para permitir el vaciado de la vejiga." },
    { e: "Importancia clínica", o: "Incontinencia urinaria: El debilitamiento del esfínter externo (tras partos o cirugías de próstata) produce escapes involuntarios de orina al toser, reír o hacer esfuerzo.", f: "—" }
  ],
  "iliaco": [
    { e: "Iliaco", o: "El ilion es el hueso más grande y superior de la pelvis (forma el ala de la cadera). El músculo ilíaco ocupa su cara interna (fosa ilíaca) y se une al psoas mayor para insertarse en el fémur.", f: "El hueso brinda soporte y protección a las vísceras pélvicas y abdominales bajas; el músculo ilíaco es un potente flexor de la cadera." },
    { e: "Importancia clínica", o: "Tensión del iliopsoas: Su acortamiento por estar mucho tiempo sentado produce dolor lumbar bajo y rigidez en la ingle.", f: "—" }
  ],
  "inguinal": [
    { e: "Inguinal", o: "Región inferior y lateral del abdomen donde el tronco se une con el muslo (ingle), atravesada oblicuamente por el conducto inguinal (por donde pasan el cordón espermático en el hombre o el ligamento redondo en la mujer).", f: "Permite la transición vascular, nerviosa y reproductiva entre la cavidad pélvica/abdominal y las estructuras genitales y del muslo." },
    { e: "Importancia clínica", o: "Hernia inguinal: Es la hernia abdominal más frecuente; ocurre cuando parte del intestino o grasa protruye a través de una zona débil de la pared inguinal.", f: "—" }
  ],
  "interiliaco, sacro": [
    { e: "Interiliaco, sacro", o: "Unión topográfica central entre el espacio interilíaco (borde posterior de ambos huesos ilíacos) y la cara posterior del hueso sacro.", f: "Zona de estabilidad ligamentosa posterior que sostiene la pelvis al permanecer de pie o caminar." },
    { e: "Importancia clínica", o: "Dolor lumbosacro: Frecuente en sobrecargas posturales, embarazo o inflamación de las articulaciones sacroilíacas.", f: "—" }
  ],
  "interiliaco,sacro": [
    { e: "Interiliaco,sacro", o: "Referencia anatómica combinada de la transición posterior entre los huesos ilíacos y el sacro en la línea media baja de la espalda.", f: "Protege el canal sacro posterior y sirve de inserción a la fascia toracolumbar y al músculo erector de la columna." },
    { e: "Importancia clínica", o: "Evaluación focal: Permite diferenciar el dolor mecánico lumbar bajo de la sacroileítis inflamatoria.", f: "—" }
  ],
  "isquión": [
    { e: "Isquión", o: "Porción inferior y posterior del hueso coxal de la pelvis, situada debajo del ilion y detrás del pubis. Junto con estos dos huesos delimita el agujero obturador.", f: "Soporta el peso corporal en posición sentada y presta inserción a músculos clave de la cadera y el muslo posterior." },
    { e: "Importancia clínica", o: "Fracturas pélvicas: En caídas o accidentes graves, su lesión requiere descartar daño en la uretra o en el nervio ciático vecino.", f: "—" }
  ],
  "isquión interior": [
    { e: "Isquión interior", o: "Superficie medial (interna) del hueso isquion, orientada hacia la cavidad pélvica menor y la fosa isquioanal. En su espina isquiática se inserta el ligamento sacroespinoso y cerca discurre el nervio pudendo (canal de Alcock).", f: "Forma parte de la pared lateral de la pelvis menor y da anclaje a músculos del suelo pélvico (elevador del ano y obturador interno)." },
    { e: "Importancia clínica", o: "Atrapamiento del nervio pudendo: La compresión del nervio en la cara interna del isquion causa dolor pélvico crónico que empeora al sentarse.", f: "—" }
  ],
  "ligmanento sexual": [
    { e: "Ligmanento sexual", o: "Término topográfico descriptivo (frecuente en biomagnetismo) que alude a los ligamentos de sostén pélvico-genital: el ligamento suspensorio del pene/clítoris (une el órgano eréctil a la sínfisis del pubis) y el ligamento redondo del útero.", f: "Mantienen la posición, el ángulo y la estabilidad anatómica de los órganos reproductores externos e internos durante el movimiento y la actividad sexual." },
    { e: "Importancia clínica", o: "Dolor en el ligamento redondo: Muy común durante el embarazo debido al estiramiento rápido provocado por el crecimiento del útero.", f: "—" }
  ],
  "línea arcuata": [
    { e: "Línea arcuata", o: "Reborde óseo liso y redondeado en la cara interna del hueso ilion que, junto con el promontorio sacro y el borde superior del pubis, define la abertura superior de la pelvis (estrecho pélvico superior).", f: "Separa anatómicamente la pelvis mayor (falsa) (que contiene intestinos) de la pelvis menor (verdadera) (que aloja la vejiga, recto y órganos reproductores)." },
    { e: "Importancia clínica", o: "Obstetricia: Su diámetro es fundamental para determinar si la cabeza fetal puede descender de manera segura durante el parto vaginal.", f: "—" }
  ],
  "nervio inguinal (der.)": [
    { e: "Nervio inguinal (der.)", o: "Nervio ilioinguinal del lado derecho, que desciende por la fosa ilíaca derecha y emerge en la ingle derecha.", f: "Recoge la sensibilidad de la región inguinal derecha y parte superior del pubis/genitales derechos." },
    { e: "Importancia clínica", o: "Diagnóstico diferencial: El dolor irradiado por el nervio inguinal derecho debe distinguirse de una hernia inguinal derecha, cólico renal derecho o apendicitis.", f: "—" }
  ],
  "nervio inigual (der.)": [
    { e: "Nervio inigual (der.)", o: "*(Nota: Corrección ortográfica de «nervio inigual»).Corresponde al nervio inguinal derecho, rama sensitivomotora de L1 que recorre el canal inguinal derecho.", f: "Mantiene la inervación sensitiva y el tono muscular protector del cuadrante inferior derecho abdominal." },
    { e: "Importancia clínica", o: "Compresión nerviosa: Su irritación provoca dolor neuropático localizado que mejora al flexionar ligeramente la cadera derecha.", f: "—" }
  ],
  "ovario (izq.,der.)": [
    { e: "Ovario (izq.,der.)", o: "Par de glándulas reproductoras femeninas alojadas simétricamente en la cavidad pélvica izquierda y derecha.", f: "Alternan o comparten la ovulación mensual y sostienen el equilibrio hormonal del ciclo menstrual, la salud ósea y cardiovascular." },
    { e: "Importancia clínica", o: "Dolor unilateral (Mittelschmerz): Muchas mujeres perciben una ligera molestia pasajera en el lado izquierdo o derecho a mitad del ciclo durante la ovulación.", f: "—" }
  ],
  "pene-timo o pene-pene": [
    { e: "Pene-timo o pene-pene", o: "Órgano genital externo masculino situado por delante y debajo de la sínfisis del pubis. Está formado por dos cuerpos cavernosos dorsales y un cuerpo esponjoso ventral que aloja la uretra.", f: "Permite la micción (salida de la orina) y la cópula / eyaculación (depósito del semen durante la reproducción). *(Nota: Los términos «pene-timo» o «pene-pene» corresponden a denominaciones de pares de rastreo en biomagnetismo,…" },
    { e: "Importancia clínica", o: "Fimosis, disfunción eréctil e ITS: Evaluación urológica clave para salud urinaria, vascular y reproductiva.", f: "—" }
  ],
  "piso pélvico": [
    { e: "Piso pélvico", o: "Conjunto de músculos (principalmente el elevador del ano y el coccígeo), fascias y ligamentos que forman una «hamaca» resistente en el fondo de la pelvis ósea.", f: "Sostiene los órganos pélvicos (vejiga, útero/próstata y recto) contra la gravedad, controla los esfínteres urinario y anal, y participa en la función sexual y el parto." },
    { e: "Importancia clínica", o: "Prolapso e incontinencia: Su debilitamiento por partos, edad o esfuerzo crónico causa escapes de orina o descenso de órganos pélvicos; se fortalece con ejercicios de Kegel.", f: "—" }
  ],
  "plexo lumbosacro": [
    { e: "Plexo lumbosacro", o: "Gran red nerviosa situada en la pared posterior de la pelvis y la zona lumbar, formada por la unión del plexo lumbar (L1–L4) y el plexo sacro (L4–S4).", f: "Origina casi todos los nervios que dan movimiento y sensibilidad a la pelvis, glúteos y miembros inferiores, destacando el nervio ciático (el nervio más largo y grueso del cuerpo) y el nervio femoral." },
    { e: "Importancia clínica", o: "Ciática y plexopatías: Su compresión por hernias discales, tumores pélvicos o espasmo del músculo piriforme produce dolor eléctrico que baja por el glúteo y la pierna.", f: "—" }
  ],
  "pudendo": [
    { e: "Pudendo", o: "El nervio pudendo nace de las raíces sacras S2–S4, rodea la espina isquiática y atraviesa el periné para inervar los genitales externos y el ano.", f: "Es el principal nervio sensitivo de los genitales externos y periné, y controla motoramente los esfínteres voluntarios anal y uretral." },
    { e: "Importancia clínica", o: "Neuralgia del pudendo y bloqueo obstétrico: Su irritación provoca dolor pélvico urente al sentarse; el bloqueo del pudendo se usa como anestesia local durante el parto.", f: "—" }
  ],
  "rama isquión": [
    { e: "Rama isquión", o: "Puente óseo inferior del hueso coxal que se proyecta hacia adelante y arriba desde la tuberosidad isquiática para unirse con la rama inferior del pubis, delimitando el borde inferior del agujero obturador.", f: "Forma el arco subpúbico, sirve de inserción a los músculos aductores del muslo y fija la raíz de los cuerpos cavernosos." },
    { e: "Importancia clínica", o: "Fracturas de pelvis y lesión uretral: En traumatismos de alta energía, una fractura desplazada de esta rama puede lesionar la uretra bulbar o membranosa.", f: "—" }
  ],
  "saco de douglas": [
    { e: "Saco de douglas", o: "Es el punto más bajo y profundo de la cavidad peritoneal, situado en la pelvis femenina exactamente entre el útero (adelante) y el recto (atrás). *(En el hombre su equivalente es el fondo de saco rectovesical).*", f: "Permite la expansión y el deslizamiento fisiológico sin fricción entre el recto y el útero/vagina." },
    { e: "Importancia clínica", o: "Detección de líquido libre: Por efecto de la gravedad, es el primer sitio donde se acumula sangre, pus o líquido en casos de embarazo ectópico roto, infección pélvica o ascitis, detectable fácilmente por ecografía.", f: "—" }
  ],
  "suelo pélvico": [
    { e: "Suelo pélvico", o: "Sinónimo anatómico de piso pélvico; diafragma fibromuscular inferior que cierra la salida de la pelvis ósea desde el pubis hasta el cóccix.", f: "Sostiene las vísceras intrapélvicas, mantiene la continencia y colabora en la estabilidad del tronco (core profundo) junto con el diafragma y el transverso abdominal." },
    { e: "Importancia clínica", o: "Rehabilitación pélvica: La fisioterapia de suelo pélvico es el tratamiento de primera línea para la incontinencia urinaria y el dolor pélvico crónico.", f: "—" }
  ],
  "suprapúbico": [
    { e: "Suprapúbico", o: "Zona abdominal baja y central situada inmediatamente por encima de la sínfisis del pubis (debajo del ombligo). En profundidad se proyecta la vejiga urinaria (especialmente cuando está llena) y el útero en la mujer.", f: "Referencia clínica clave para la exploración vesical y ginecológica externa." },
    { e: "Importancia clínica", o: "Retención urinaria y cistitis: El dolor o abultamiento suprapúbico («globo vesical») indica infección urinaria o imposibilidad para vaciar la vejiga; en urgencias permite punciones o sondajes suprapúbicos.", f: "—" }
  ],
  "testículo": [
    { e: "Testículo", o: "Gónada masculina par y ovoide alojada fuera de la cavidad abdominal dentro del escroto, lo que le permite mantenerse entre 2 y 3 °C por debajo de la temperatura corporal.", f: "Produce espermatozoides en los túbulos seminíferos (función reproductiva) y secreta testosterona en las células de Leydig (hormona clave para la masa muscular, voz, libido y densidad ósea)." },
    { e: "Importancia clínica", o: "Torsión testicular, orquitis y cáncer: Cualquier dolor testicular súbito intenso o bulto duro indoloro requiere atención urológica urgente.", f: "—" }
  ],
  "testículo (der.)": [
    { e: "Testículo (der.)", o: "Gónada masculina alojada en el hemiescroto derecho. En la mayoría de los hombres se sitúa ligeramente más alto que el testículo izquierdo.", f: "Contribuye en conjunto con el izquierdo a la producción hormonal de testosterona y a la espermatogénesis." },
    { e: "Importancia clínica", o: "Evaluación unilateral: El aumento de volumen o dolor localizado únicamente en el lado derecho permite orientar el diagnóstico hacia hidrocele, quiste de epidídimo o torsión derecha.", f: "—" }
  ],
  "trompa": [
    { e: "Trompa", o: "Par de conductos musculares delgados (de 10 a 12 cm) que se extienden desde las esquinas superiores del útero hacia los ovarios, terminando en flecos móviles llamados fimbrias.", f: "Captan el óvulo recién liberado por el ovario y constituyen el lugar normal donde ocurre la fecundación; luego transportan el embrión hacia la cavidad uterina." },
    { e: "Importancia clínica", o: "Embarazo ectópico y salpingitis: Si una trompa está dañada o cicatrizada por infecciones previas, el embrión puede implantarse en ella causando un embarazo ectópico (emergencia médica).", f: "—" }
  ],
  "vagina (testículo)": [
    { e: "Vagina (testículo)", o: "*(Nota topográfica: En ciertos listados de biomagnetismo se anota «vagina (testículo)» para indicar la equivalencia anatómica del punto de rastreo según el sexo del paciente).En la mujer corresponde al canal vaginal; en el hombre,…", f: "Estructuras homólogas en la función reproductiva, hormonal y de continuidad anatómica del periné inferior." },
    { e: "Importancia clínica", o: "Atención diferenciada: La exploración clínica y el diagnóstico siempre se realizan de acuerdo con la anatomía genital correspondiente.", f: "—" }
  ],
  "aductor": [
    { e: "Aductor", o: "Grupo muscular situado en el compartimento medial (interno) del muslo, integrado principalmente por el aductor largo, aductor corto, aductor mayor, grácil y pectíneo. Se extienden desde el hueso pubis/isquion hasta la línea áspera del fémur.", f: "Ejecutan la aducción de la cadera (acercan la pierna hacia la línea media del cuerpo), estabilizan la pelvis al caminar o correr y colaboran en la flexión y rotación del muslo." },
    { e: "Importancia clínica", o: "Pubalgia y desgarros inguinales: Muy frecuentes en deportes con cambios bruscos de dirección (como fútbol o tenis), provocando dolor intenso en la cara interna del muslo y la ingle.", f: "—" }
  ],
  "aductor menor": [
    { e: "Aductor menor", o: "Músculo corto y triangular situado en la parte alta y profunda de la cara interna del muslo, por detrás del aductor largo y por delante del aductor mayor. Nace en el pubis y se inserta en el tercio superior del fémur.", f: "Aduce (cierra) y flexiona ligeramente el muslo en la articulación de la cadera, además de estabilizar la pelvis en apoyo monopodal." },
    { e: "Importancia clínica", o: "Distensión inguinal: Su cercanía al nervio obturador hace que las sobrecargas o inflamaciones locales puedan irradiar molestias hacia la rodilla interna.", f: "—" }
  ],
  "aquiles inferior": [
    { e: "Aquiles inferior", o: "Porción más distal del tendón de Aquiles, exactamente donde sus fibras se insertan en la tuberosidad posterior del calcáneo en el talón, flanqueada por la bursa retrocalcánea.", f: "Absorbe el impacto mecánico directo del talón contra el suelo y transmite la tracción final para el despegue del pie." },
    { e: "Importancia clínica", o: "Tendinopatía insercional y deformidad de Haglund: Dolor e inflamación en la parte baja del talón que empeora con el roce del calzado rígido.", f: "—" }
  ],
  "aquiles sup": [
    { e: "Aquiles sup", o: "Región proximal del tendón calcáneo en el tercio medio-inferior posterior de la pierna, justo debajo del relieve muscular de los gemelos.", f: "Asegura la transmisión elástica y continua de energía durante la zancada y la marcha." },
    { e: "Importancia clínica", o: "Tendinopatía de la porción media: Zona de menor irrigación sanguínea del tendón, lo que la hace vulnerable a inflamación crónica y roturas.", f: "—" }
  ],
  "aquiles superior": [
    { e: "Aquiles superior", o: "Porción proximal o alta del tendón de Aquiles, situada en la transición donde el músculo gastrocnemio (gemelos) y el sóleo se transforman en tejido tendinoso fibroso.", f: "Concentra y canaliza la fuerza contráctil de los músculos de la pantorrilla hacia el tendón calcáneo." },
    { e: "Importancia clínica", o: "Lesión de la unión miotendinosa: Es una zona propensa a microdesgarros y a la llamada «pierna del tenista» tras arranques o saltos explosivos.", f: "—" }
  ],
  "cabeza cuello femur": [
    { e: "Cabeza cuello femur", o: "Cabeza femoral: Extremo proximal esférico del fémur que encaja dentro del acetábulo de la pelvis formando la cadera. Cuello femoral: Segmento óseo estrecho e inclinado que une la cabeza con la diáfisis femoral.", f: "Soportan todo el peso del tronco en bipedestación y permiten los amplios movimientos de flexión, extensión, rotación y abducción de la cadera." },
    { e: "Importancia clínica", o: "Fractura de cadera y necrosis avascular: Muy frecuentes en adultos mayores con osteoporosis; la fractura del cuello puede cortar la irrigación arterial hacia la cabeza femoral.", f: "—" }
  ],
  "cabeza de peroné": [
    { e: "Cabeza de peroné", o: "Prominencia ósea redondeada situada en la cara lateral (externa) de la rodilla, inmediatamente por debajo de la meseta tibial externa.", f: "Se articula con la tibia lateral y sirve de inserción para el ligamento colateral lateral de la rodilla y el tendón del bíceps femoral." },
    { e: "Importancia clínica", o: "Lesión del nervio peroneo común: Este nervio rodea directamente el cuello justo debajo de la cabeza del peroné; un golpe o yeso apretado puede lesionarlo causando «pie caído».", f: "—" }
  ],
  "cadera": [
    { e: "Cadera", o: "Articulación esférica profunda (enartrosis) que une el hueso coxal (acetábulo) de la pelvis con la cabeza del fémur, reforzada por una cápsula fibrosa gruesa y potentes ligamentos.", f: "Soporta el peso corporal en reposo y movimiento, y permite movilidad en los tres ejes (flexión/extensión, abducción/aducción y rotaciones) con gran estabilidad." },
    { e: "Importancia clínica", o: "Artrosis de cadera (coxartrosis) y displasia: El desgaste del cartílago produce dolor inguinal que irradia hacia el muslo y rigidez progresiva para caminar o vestirse.", f: "—" }
  ],
  "ciático": [
    { e: "Ciático", o: "Es el nervio más largo y grueso del cuerpo humano. Nace del plexo lumbosacro (L4–S3), sale de la pelvis por la escotadura ciática mayor, desciende por el centro de la nalga y la cara posterior del muslo hasta dividirse en los nervios tibial y peroneo común en…", f: "Controla motoramente casi todos los músculos posteriores del muslo, toda la pierna y el pie, y recoge su sensibilidad cutánea." },
    { e: "Importancia clínica", o: "Ciática: Dolor intenso, ardor o descarga eléctrica que nace en la espalda baja o glúteo y baja por la pierna hasta el pie, habitualmente por una hernia discal lumbar o espasmo del músculo piriforme.", f: "—" }
  ],
  "cruris": [
    { e: "Cruris", o: "En anatomía clínica, el término latino cruris designa específicamente el segmento del miembro inferior situado entre la rodilla y el tobillo (la pierna propiamente dicha), formado por la tibia, el peroné y sus compartimentos musculares.", f: "Permite el soporte vertical del peso corporal y la propulsión del pie durante la marcha y la carrera." },
    { e: "Importancia clínica", o: "Síndrome compartimental y fracturas: Los golpes de alta energía o fracturas tibiales pueden elevar peligrosamente la presión dentro de sus compartimentos musculares.", f: "—" }
  ],
  "cuádriceps (izq).": [
    { e: "Cuádriceps (izq).", o: "Grupo muscular cuádriceps femoral del muslo anterior izquierdo, formado por las cuatro porciones musculares que convergen en la rótula izquierda.", f: "Ejecuta la extensión y estabilidad de la rodilla izquierda durante la bipedestación y la marcha." },
    { e: "Importancia clínica", o: "Asimetría muscular: Comparar su volumen y fuerza con el derecho permite detectar atrofia por lesión ligamentosa, cirugía de rodilla o compresión radicular L3–L4 izquierda.", f: "—" }
  ],
  "escotadura ciática": [
    { e: "Escotadura ciática", o: "Aberturas curvas en el borde posterior del hueso coxal (entre el ilion y el isquion) convertidas en forámenes por los ligamentos sacroespinoso y sacrotuberoso.", f: "Permiten la salida del nervio ciático, el músculo piriforme, vasos glúteos y el nervio pudendo desde la pelvis hacia el glúteo y el muslo." },
    { e: "Importancia clínica", o: "Síndrome piriforme: La compresión o irritación del nervio ciático a su paso por la escotadura ciática mayor produce dolor glúteo irradiado hacia la pierna.", f: "—" }
  ],
  "fémur": [
    { e: "Fémur", o: "Es el hueso más largo, pesado y resistente del cuerpo humano. Forma el esqueleto del muslo, articulándose arriba con la pelvis (cadera) y abajo con la tibia y la rótula (rodilla).", f: "Soporta todo el peso del cuerpo en posición erguida, sirve de palanca para los músculos más potentes del cuerpo y almacena médula ósea en su interior." },
    { e: "Importancia clínica", o: "Fractura femoral: Las fracturas de la diáfisis requieren impactos de alta energía y conllevan riesgo de sangrado importante o embolia grasa.", f: "—" }
  ],
  "femur posterior": [
    { e: "Femur posterior", o: "Región posterior del muslo ubicada sobre la línea áspera del fémur, cubierta por los músculos isquiotibiales (bíceps femoral, semitendinoso y semimembranoso) y recorrida profundamente por el nervio ciático.", f: "Ejecuta la flexión de la rodilla y la extensión de la cadera, frenando y controlando la pierna durante la carrera." },
    { e: "Importancia clínica", o: "Desgarro de isquiotibiales: Una de las lesiones musculares más habituales en velocistas y futbolistas.", f: "—" }
  ],
  "gemelo": [
    { e: "Gemelo", o: "Músculo superficial y voluminoso de la pantorrilla (cara posterior de la pierna), compuesto por dos cabezas (medial y lateral) que nacen en los cóndilos del fémur y se unen al tendón de Aquiles.", f: "Ejecuta la flexión plantar del tobillo (impulso al caminar, correr o saltar) y colabora en la flexión de la rodilla." },
    { e: "Importancia clínica", o: "Calambres y rotura fibrilar («pedrada»): Muy propenso a calambres nocturnos y desgarros agudos en actividades de aceleración súbita.", f: "—" }
  ],
  "glúteo (izq.)": [
    { e: "Glúteo (izq.)", o: "Musculatura glútea del lado izquierdo situada sobre la cara posterior externa del ilion izquierdo y cubriendo la emergencia del nervio ciático izquierdo.", f: "Estabiliza la hemipelvis izquierda y propulsa la pierna izquierda durante la marcha." },
    { e: "Importancia clínica", o: "Dolor unilateral: El dolor profundo en el glúteo izquierdo puede originarse en contractura del piriforme, sacroileítis izquierda o ciática L5–S1.", f: "—" }
  ],
  "glúteo (sup)": [
    { e: "Glúteo (sup)", o: "Porción alta de la región glútea situada justo debajo de la cresta ilíaca, en relación con los músculos glúteo medio, glúteo menor y el paquete vasculonervioso glúteo superior.", f: "Permite la abducción de la cadera y mantiene nivelada la pelvis al apoyar una sola pierna." },
    { e: "Importancia clínica", o: "Zona segura de punción: Corresponde al cuadrante superoexterno clásico utilizado para inyecciones intramusculares profundas.", f: "—" }
  ],
  "gluteo medio": [
    { e: "Gluteo medio", o: "Músculo grueso y abanico situado en la cara lateral de la cadera, debajo del glúteo mayor y encima del glúteo menor, extendido desde el ilion hasta el trocánter mayor del fémur.", f: "Es el principal abductor de la cadera y el estabilizador clave que evita que la pelvis caiga hacia el lado contrario cuando levantamos un pie al caminar." },
    { e: "Importancia clínica", o: "Marcha de Trendelenburg: Su debilidad o lesión del nervio glúteo superior provoca cojera con caída de la pelvis hacia el lado opuesto.", f: "—" }
  ],
  "glúteo menor": [
    { e: "Glúteo menor", o: "Es el más pequeño y más profundo de los tres músculos glúteos, ubicado directamente debajo del glúteo medio en la cara externa del hueso ilíaco hasta el trocánter mayor.", f: "Colabora con el glúteo medio en la abducción y rotación interna del muslo, manteniendo la cabeza femoral centrada en el acetábulo." },
    { e: "Importancia clínica", o: "Síndrome de dolor trocantérico: Su tendinopatía suele provocar dolor lateral en la cadera que empeora al acostarse sobre ese lado.", f: "—" }
  ],
  "lateral corrector": [
    { e: "Lateral corrector", o: "*(Nota topográfica: Denominación empleada en terapia manual y biomagnetismo para alinear la banda externa del miembro inferior).Anatómicamente corresponde a la zona lateral de la rodilla/muslo donde actúan el tracto iliotibial y el retináculo patelar lateral.", f: "Estabiliza lateralmente la rodilla y mantiene la alineación centrada de la rótula durante la flexoextensión." },
    { e: "Importancia clínica", o: "Síndrome de la banda iliotibial: La fricción repetitiva en esta zona lateral causa dolor externo de rodilla muy común en corredores («rodilla del corredor»).", f: "—" }
  ],
  "ligamento ext. rodilla": [
    { e: "Ligamento ext. rodilla", o: "Fuerte cordón fibroso situado en la cara lateral (externa) de la rodilla, extendido desde el epicóndilo lateral del fémur hasta la cabeza del peroné.", f: "Estabiliza la rodilla impidiendo que se abra o doble hacia adentro (estabilidad frente al varo)." },
    { e: "Importancia clínica", o: "Esguince de LCL: Se lesiona ante golpes directos en la cara interna de la rodilla que empujan la articulación hacia afuera.", f: "—" }
  ],
  "ligamento int. de rótula": [
    { e: "Ligamento int. de rótula", o: "Banda fibrosa de refuerzo situada en la cara medial (interna) de la rótula, que conecta el borde interno patelar con el fémur y el vasto medial.", f: "Es el principal estabilizador que evita que la rótula se luxe hacia afuera durante la flexión inicial de la rodilla." },
    { e: "Importancia clínica", o: "Luxación lateral de rótula: Es la estructura que con mayor frecuencia se desgarra cuando la rótula se sale de su sitio hacia el lado externo.", f: "—" }
  ],
  "ligamento int. rótula": [
    { e: "Ligamento int. rótula", o: "Estructura ligamentosa patelofemoral medial ubicada en el borde interno de la rótula dentro de la cápsula anterior de la rodilla.", f: "Mantiene el deslizamiento centrado de la rótula sobre la tróclea femoral." },
    { e: "Importancia clínica", o: "Síndrome patelofemoral: Su laxitud o sobrecarga favorece el desgaste del cartílago detrás de la rótula (*condromalacia rotuliana*).", f: "—" }
  ],
  "ligamento int. rodilla": [
    { e: "Ligamento int. rodilla", o: "Banda fibrosa ancha y plana ubicada en la cara medial (interna) de la rodilla, extendida desde el cóndilo medial del fémur hasta la tibia proximal (adherida al menisco interno).", f: "Evita que la rodilla se abra o colapse hacia adentro (estabilidad frente al valgo)." },
    { e: "Importancia clínica", o: "Esguince de rodilla más común: Frecuente en deportes de contacto tras impactos en la cara externa de la rodilla.", f: "—" }
  ],
  "maleolo externo": [
    { e: "Maleolo externo", o: "Prominencia ósea dura y puntiaguda situada en la cara externa (lateral) del tobillo, formada por el extremo inferior del peroné. Se proyecta ligeramente más abajo y atrás que el maléolo interno.", f: "Forma la pared externa de la mortaja del tobillo, impidiendo el desplazamiento lateral del astrágalo y dando anclaje a los ligamentos laterales." },
    { e: "Importancia clínica", o: "Esguince y fractura de tobillo: Es la estructura ósea que se lesiona con mayor frecuencia al torcerse el tobillo hacia adentro (*inversión*).", f: "—" }
  ],
  "maleolo interno": [
    { e: "Maleolo interno", o: "Prominencia ósea gruesa y redondeada en la cara interna (medial) del tobillo, formada por el extremo distal de la tibia.", f: "Estabiliza la cara interna del tobillo y sirve de inserción al resistente ligamento deltoideo." },
    { e: "Importancia clínica", o: "Fractura bimaleolar o de tobillo: Su fractura suele requerir valoración ortopédica rigurosa para asegurar la alineación de la articulación.", f: "—" }
  ],
  "nervio femoral": [
    { e: "Nervio femoral", o: "Es la rama terminal más grande del plexo lumbar (L2–L4). Desciende por la pelvis, pasa bajo el ligamento inguinal por el triángulo de Scarpa (lateral a la arteria femoral) y se divide hacia el muslo anterior.", f: "Controla motoramente el cuádriceps (extender la rodilla) y flexores de cadera, y recoge la sensibilidad de la cara anterior del muslo y medial de la pierna (nervio safeno)." },
    { e: "Importancia clínica", o: "Neuropatía femoral: Su compresión o lesión causa incapacidad para extender la rodilla, pérdida del reflejo rotuliano y tropiezos frecuentes.", f: "—" }
  ],
  "pata de ganso": [
    { e: "Pata de ganso", o: "Zona de inserción tendinosa común en forma de abanico («pata de ganso») situada en la cara anteromedial (interna) superior de la tibia, unos centímetros debajo de la rodilla. Reúne los tendones de los músculos sartorio, grácil y semitendinoso.", f: "Estabiliza dinámicamente la cara interna de la rodilla y colabora en su flexión y rotación interna." },
    { e: "Importancia clínica", o: "Bursitis anserina: Inflamación muy común que provoca dolor localizado en la parte interna y baja de la rodilla, sobre todo al subir escaleras o levantarse de una silla.", f: "—" }
  ],
  "peroné": [
    { e: "Peroné", o: "Hueso largo, fino y delgado situado en la cara lateral (externa) de la pierna, paralelo a la tibia.", f: "No soporta casi peso corporal directo, pero actúa como puntal estabilizador del tobillo (formando el maléolo externo) y sirve de inserción a numerosos músculos de la pierna." },
    { e: "Importancia clínica", o: "Fractura de peroné e injerto óseo: Frecuente en torceduras graves de tobillo; su parte central se utiliza con éxito como injerto óseo vascularizado en cirugía reconstructiva.", f: "—" }
  ],
  "plexo rodilla": [
    { e: "Plexo rodilla", o: "Red periarticular de finas ramas nerviosas (de los nervios femoral, ciático, tibial y obturador) y arteriales (arterias geniculares) que rodean la cápsula de la rodilla.", f: "Coordina la propiocepción (percepción de la posición de la rodilla), la sensibilidad articular y el riego sanguíneo de los meniscos, ligamentos y cápsula." },
    { e: "Importancia clínica", o: "Bloqueo de nervios geniculados: En artrosis severa de rodilla que no responde a analgésicos, pueden bloquearse estas ramas para aliviar el dolor crónico.", f: "—" }
  ],
  "plexo tobillo": [
    { e: "Plexo tobillo", o: "Convergencia de ramas nerviosas terminales (tibial, peroneo profundo, peroneo superficial, sural y safeno) alrededor de los maléolos del tobillo en su camino hacia el pie.", f: "Proporciona toda la sensibilidad y control motor fino del pie y los dedos." },
    { e: "Importancia clínica", o: "Bloqueo del tobillo: Utilizado en anestesia regional para realizar cirugías de pie y dedos de manera segura y localizada.", f: "—" }
  ],
  "rama isquiática": [
    { e: "Rama isquiática", o: "Segmento óseo inferior del isquion que avanza hacia el pubis delimitando el borde inferior del agujero obturador.", f: "Sostiene el periné anterior y presta inserción a los músculos aductores del muslo." },
    { e: "Importancia clínica", o: "Traumatismos pélvicos: Vulnerable en fracturas del anillo pélvico anterior.", f: "—" }
  ],
  "retrotensor fascia lata": [
    { e: "Retrotensor fascia lata", o: "Región posterior inmediata al músculo tensor de la fascia lata, situada en la parte posterolateral alta de la cadera/muslo, en relación con el borde anterior del glúteo medio.", f: "Colabora en la estabilización lateral de la pelvis y la tensión posterior del tracto iliotibial durante la marcha." },
    { e: "Importancia clínica", o: "Tensión miofascial: Zona frecuente de puntos gatillo que irradian dolor por el costado externo del muslo.", f: "—" }
  ],
  "rodilla": [
    { e: "Rodilla", o: "Articulación sinovial más grande y compleja del cuerpo, que une el fémur, la tibia y la rótula. Está estabilizada por cuatro ligamentos principales (cruzados anterior/posterior y colaterales medial/lateral) y amortiguada por dos meniscos.", f: "Soporta el peso del cuerpo y permite la flexión y extensión indispensables para caminar, sentarse, agacharse y saltar." },
    { e: "Importancia clínica", o: "Lesiones de menisco, LCA y artrosis: Altamente vulnerable a torsiones deportivas y desgaste degenerativo con la edad.", f: "—" }
  ],
  "rodilla interna": [
    { e: "Rodilla interna", o: "Cara medial (interna) de la articulación de la rodilla, integrada por el cóndilo femoral medial, la meseta tibial medial, el menisco interno, el ligamento colateral medial y la pata de ganso.", f: "Absorbe aproximadamente el 60–70 % de la carga mecánica que pasa a través de la rodilla al caminar." },
    { e: "Importancia clínica", o: "Gonartrosis medial: Por soportar mayor carga, es el lado de la rodilla que con más frecuencia sufre desgaste de cartílago y dolor crónico.", f: "—" }
  ],
  "rodilla ligamento pancreático": [
    { e: "Rodilla ligamento pancreático", o: "*(Nota de precisión anatómica: No existe un «ligamento pancreático» en la rodilla; esta denominación suele aparecer por error de transcripción o como referencia combinada en listados de biomagnetismo).En la rodilla los ligamentos principales son los cruzados (…", f: "Los ligamentos de la rodilla estabilizan la articulación impidiendo desplazamientos anormales entre el fémur y la tibia." },
    { e: "Importancia clínica", o: "Evaluación ortopédica: La inestabilidad o dolor en la rodilla siempre debe explorarse diferenciando lesiones meniscales, ligamentosas o rotulianas.", f: "—" }
  ],
  "rótula": [
    { e: "Rótula", o: "Es el hueso sesamoideo más grande del cuerpo humano, de forma triangular y plana, situado en la cara anterior de la rodilla e incluido dentro del tendón del músculo cuádriceps.", f: "Actúa como una polea biomecánica que aumenta hasta en un 30–50 % la eficiencia y fuerza del cuádriceps al extender la rodilla, además de proteger la articulación frontal." },
    { e: "Importancia clínica", o: "Condromalacia rotuliana y fractura: El desgaste de su cartílago posterior produce dolor al subir escaleras o estar sentado largo tiempo; los golpes directos pueden fracturarla.", f: "—" }
  ],
  "semimembranos o": [
    { e: "Semimembranos o", o: "Músculo largo y aplanado del compartimento posterior e interno del muslo (uno de los tres isquiotibiales), extendido desde la tuberosidad isquiática hasta la cara posterior y medial de la tibia.", f: "Flexiona la rodilla, extiende la cadera y rota internamente la tibia cuando la rodilla está flexionada." },
    { e: "Importancia clínica", o: "Quiste de Baker y distensiones: Entre su tendón y el gemelo interno se forma el quiste poplíteo de Baker; es vulnerable a distensiones en deportes de carrera.", f: "—" }
  ],
  "semitendinoso": [
    { e: "Semitendinoso", o: "Músculo posterior e interno del muslo (grupo isquiotibial) caracterizado por su largo tendón distal que forma parte de la pata de ganso en la tibia proximal.", f: "Flexiona la rodilla, extiende la cadera y estabiliza medialmente la rodilla." },
    { e: "Importancia clínica", o: "Reconstrucción de LCA: Su tendón largo y resistente es el injerto autólogo más utilizado en cirugía para reconstruir el ligamento cruzado anterior roto.", f: "—" }
  ],
  "suprapoplíteo": [
    { e: "Suprapoplíteo", o: "Zona situada en la parte posterior del muslo inmediatamente por encima de la fosa poplítea (corva), delimitada por la separación de los músculos bíceps femoral (afuera) y semimembranoso/semitendinoso (adentro).", f: "Marca el punto donde el nervio ciático suele dividirse en sus dos ramas terminales: nervio tibial y nervio peroneo común." },
    { e: "Importancia clínica", o: "Bloqueo ciático poplíteo: Es el sitio clásico de anestesia regional ecoguiada para cirugías de pie y tobillo.", f: "—" }
  ],
  "tibia": [
    { e: "Tibia", o: "Es el hueso largo, grueso y resistente situado en la cara anteromedial (interna) de la pierna («espinilla»). Soporta alrededor del 85–90 % del peso corporal entre la rodilla y el tobillo.", f: "Sostiene el peso del cuerpo en bipedestación y forma las superficies articulares principales de la rodilla y el tobillo." },
    { e: "Importancia clínica", o: "Fractura tibial y periostitis: Por estar cubierta solo por piel en su borde anterior, es muy susceptible a fracturas expuestas y a inflamación por sobreuso en corredores (*periostitis tibial*).", f: "—" }
  ],
  "tibia inf.": [
    { e: "Tibia inf.", o: "Porción distal anterior e interna de la pierna cerca del tobillo.", f: "Sirve de soporte estructural del tobillo y de paso para los tendones tibiales y extensores del pie." },
    { e: "Importancia clínica", o: "Retardo de consolidación: Es una zona con menor irrigación muscular, por lo que sus fracturas suelen tardar más tiempo en soldar.", f: "—" }
  ],
  "tibia inferior": [
    { e: "Tibia inferior", o: "Tercio inferior de la tibia que se ensancha formando el pilón tibial y el maléolo interno del tobillo.", f: "Distribuye el peso del cuerpo directamente sobre el hueso astrágalo del pie." },
    { e: "Importancia clínica", o: "Fracturas de pilón tibial: Traumatismos axiales graves con alto riesgo de artrosis postraumática de tobillo.", f: "—" }
  ],
  "tibia media": [
    { e: "Tibia media", o: "Cuerpo central y triangular de la tibia, cuya cresta anterior es fácilmente palpable bajo la piel en la espinilla.", f: "Transmite la carga vertical entre la rodilla y el tobillo y presta inserción a los músculos tibiales anterior y posterior." },
    { e: "Importancia clínica", o: "Periostitis tibial («shin splints»): Dolor difuso en la cara anteromedial de la espinilla muy habitual en corredores principiantes o con calzado inadecuado.", f: "—" }
  ],
  "tibia superior": [
    { e: "Tibia superior", o: "Extremo superior ancho de la tibia formado por los cóndilos medial y lateral (mesetas tibiales), sobre los que descansan los meniscos y el fémur.", f: "Recibe todo el peso del muslo en la rodilla e incluye la tuberosidad tibial (donde se inserta el tendón rotuliano)." },
    { e: "Importancia clínica", o: "Enfermedad de Osgood-Schlatter: Dolor e inflamación en la tuberosidad tibial muy común en adolescentes deportistas durante picos de crecimiento.", f: "—" }
  ],
  "tobillo": [
    { e: "Tobillo", o: "Articulación en bisagra formada por la mortaja de la tibia y el peroné encajando sobre la cúpula del hueso astrágalo, reforzada por ligamentos laterales e internos.", f: "Permite la flexión dorsal y plantar del pie y soporta enormes fuerzas dinámicas durante la marcha, el salto y el equilibrio." },
    { e: "Importancia clínica", o: "Esguince de tobillo: Es la lesión musculoesquelética más frecuente en el deporte y la vida diaria, habitualmente por torcedura hacia adentro.", f: "—" }
  ],
  "triángulo de scarpa": [
    { e: "Triángulo de scarpa", o: "Depresión triangular en la parte anterior y superior del muslo (bajo la ingle), delimitada por el ligamento inguinal (arriba), el músculo sartorio (afuera) y el aductor largo (adentro). De afuera hacia adentro contiene el Nervio,…", f: "Es la principal vía de paso neurovascular entre el abdomen/pelvis y toda la extremidad inferior." },
    { e: "Importancia clínica", o: "Acceso vascular y pulso femoral: Sitio clave para palpar el pulso central femoral en urgencias y realizar cateterismos cardíacos o vasculares.", f: "—" }
  ],
  "trocanter menor": [
    { e: "Trocanter menor", o: "Prominencia ósea cónica y pequeña situada en la cara posteromedial e inferior del cuello femoral, más profunda e impalpable bajo la piel.", f: "Es el sitio de inserción del potente músculo iliopsoas, principal flexor de la cadera." },
    { e: "Importancia clínica", o: "Fractura por avulsión: En adolescentes deportistas puede desprenderse por una contracción brusca del psoas durante un sprint o patada.", f: "—" }
  ],
  "ulcera varicosa": [
    { e: "Ulcera varicosa", o: "*(Nota: No es un órgano anatómico, sino una lesión cutánea crónica).Se localiza típicamente en el tercio inferior y cara interna de la pierna, justo por encima del maléolo interno.", f: "Representa la consecuencia de una insuficiencia venosa crónica en la que las válvulas de las venas fallan, estancando la sangre y dificultando la oxigenación de la piel." },
    { e: "Importancia clínica", o: "Cuidado vascular: Requiere tratamiento con terapia de compresión graduada, curaciones especializadas y valoración angiológica para prevenir infecciones y favorecer su cicatrización.", f: "—" }
  ],
  "dedo gordo pie": [
    { e: "Dedo gordo pie", o: "Estructura anatómica correspondiente a la región Pie (Dedo Gordo Pie).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "juanete": [
    { e: "Juanete", o: "Estructura anatómica correspondiente a la región Pie (Juanete).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "metatarso": [
    { e: "Metatarso", o: "Estructura anatómica correspondiente a la región Pie (Metatarso).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "planta": [
    { e: "Planta", o: "Estructura anatómica correspondiente a la región Pie (Planta).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "planta del pie": [
    { e: "Planta del pie", o: "Estructura anatómica correspondiente a la región Pie (Planta Del Pie).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "primer ortejo": [
    { e: "Primer ortejo", o: "Estructura anatómica correspondiente a la región Pie (Primer Ortejo).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "retroplantar": [
    { e: "Retroplantar", o: "Estructura anatómica correspondiente a la región Pie (Retroplantar).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "supraempeine": [
    { e: "Supraempeine", o: "Estructura anatómica correspondiente a la región Pie (Supraempeine).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "talón": [
    { e: "Talón", o: "Estructura anatómica correspondiente a la región Pie (Talon).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "tarso": [
    { e: "Tarso", o: "Estructura anatómica correspondiente a la región Pie (Tarso).", f: "Soporte, relación funcional, biomecánica o regulación según el sistema al que pertenece." },
    { e: "Importancia clínica", o: "Evaluación semiológica, correlaciones imagenológicas y consideraciones terapéuticas locales o referidas.", f: "—" }
  ],
  "nanocardias": [
    { e: "Nanocardias (región paraesternal izquierda / mediastino anterior)", o: "Proyección sobre el tórax anterior izquierdo, junto al esternón y al punto Timo (habitualmente en par vertical Nanocardias–Nanocardias)", f: "Referencia topográfica de rastreo; no es una estructura oficial de la Terminologia Anatomica" },
    { e: "Límites superficiales", o: "Medial: borde lateral izquierdo del esternón; lateral: línea medioclavicular izquierda; superior: articulación esternoclavicular y 1.er cartílago costal; inferior: 4.º a 5.º espacio intercostal", f: "Delimitan la proyección de la pared torácica anterior izquierda" },
    { e: "Estratigrafía (de superficial a profundo)", o: "Piel y fascia pectoral → pectoral mayor → cartílagos costales 2.º-4.º e intercostales → arteria y venas torácicas internas → mediastino anterior (timo, ganglios paraesternales, pleura) → pericardio y ventrículo derecho", f: "Protección mecánica, elasticidad ventilatoria, irrigación, drenaje linfático y contención cardíaca" },
    { e: "Funciones principales", o: "Pared osteocartilaginosa, vasos torácicos internos, timo y ganglios paraesternales, pleura y pulmón izquierdo, pericardio y corazón anterior", f: "Protección y elasticidad ventilatoria; irrigación y drenaje; maduración de linfocitos T; intercambio gaseoso; bombeo hacia la circulación pulmonar" },
    { e: "Importancia clínica", o: "Foco pulmonar (2.º espacio) y foco tricuspídeo (4.º-5.º espacio); costocondritis (Tietze); injerto de arteria torácica interna en bypass; timomas, linfomas y metástasis; punciones y bloqueos", f: "Auscultación, diagnóstico diferencial del dolor torácico, cirugía de revascularización y drenaje linfático" }
  ],
  "huastecas": [
    { e: "Huastecas (región temporoparietal bilateral)", o: "Plano lateral del cráneo, por encima del borde superior de ambos pabellones auriculares; transición entre la fosa temporal, la escama del temporal y el borde inferior del parietal", f: "Punto de rastreo en par bilateral Huastecas–Huastecas; no es una estructura oficial de la Terminologia Anatomica" },
    { e: "Límites superficiales", o: "Inferior: borde superior del pabellón auricular y raíz del arco cigomático; superior: línea temporal superior del parietal; anterior: pterion y apófisis cigomática del frontal; posterior: región retroauricular y sutura parietomastoidea", f: "Delimitan la proyección lateral del cráneo" },
    { e: "Estratigrafía (de superficial a profundo)", o: "Cuero cabelludo y galea → músculo auricular superior y temporal → arteria temporal superficial y nervios auriculotemporal y facial → escama temporal, borde parietal y sutura escamosa → duramadre y arteria meníngea media → lóbulo temporal (surco lateral, circunvolución temporal superior, giro supramarginal)", f: "Protección, irrigación, inervación sensitiva y motora, y funciones encefálicas de la región" },
    { e: "Funciones principales", o: "Músculo temporal (masticación); arteria temporal superficial (irrigación); escama temporal y sutura escamosa (protección); arteria meníngea media (duramadre); área auditiva primaria (Heschl); área de Wernicke y giro supramarginal", f: "Recepción auditiva, comprensión del lenguaje, integración somatosensorial y fonológica y protección del lóbulo temporal" },
    { e: "Importancia clínica", o: "Traumatismo con hematoma epidural (escama temporal y arteria meníngea media); afasia de Wernicke; arteritis de células gigantes; ventana Doppler transtemporal; cefaleas y disfunción temporomandibular", f: "Riesgo neuroquirúrgico, diagnóstico del lenguaje, palpación de la arteria temporal y evaluación vascular" }
  ],
  "espermal": [
    { e: "Espermal (cordón espermático y región inguinoescrotal)", o: "Trayecto inguinoescrotal bilateral: del anillo inguinal profundo al borde posterior del testículo; par Espermal–Espermal por debajo del anillo inguinal superficial", f: "Punto de rastreo topográfico; no es una estructura oficial de la Terminologia Anatomica" },
    { e: "Límites y trayecto", o: "Anillo inguinal profundo (fascia transversalis, lateral a los vasos epigástricos inferiores) → conducto inguinal (oblicuo, de lateral a medial) → anillo inguinal superficial (aponeurosis del oblicuo externo, sobre el tubérculo del pubis) → raíz del escroto", f: "Conduce el cordón espermático del abdomen al escroto" },
    { e: "Envolturas (de superficial a profundo)", o: "Fascia espermática externa (aponeurosis del oblicuo externo), músculo y fascia cremastérica (oblicuo interno) y fascia espermática interna (fascia transversalis)", f: "Cubren y acompañan al cordón espermático" },
    { e: "Contenido principal", o: "Conducto deferente; arteria testicular, del conducto deferente y cremastérica; plexo pampiniforme; nervio genitofemoral (ramo genital), ilioinguinal y fibras autónomas; vasos linfáticos a ganglios lumbares; vestigio del proceso vaginal", f: "Transporte de espermatozoides, irrigación y drenaje del testículo, inervación y termorregulación" },
    { e: "Funciones principales", o: "Conducto deferente (peristalsis); arteria testicular (irrigación); plexo pampiniforme (drenaje e intercambio térmico 2-3 °C); músculo cremáster (elevación refleja); linfáticos (drenaje a retroperitoneo)", f: "Mantiene la temperatura óptima de la espermatogénesis y protege el testículo" },
    { e: "Importancia clínica", o: "Varicocele (85-90 % izquierdo); torsión del cordón espermático (desrotación en 4-6 h); hernias inguinales indirectas; hidrocele y quiste del cordón; vasectomía", f: "Urgencia urológica y diagnóstico quirúrgico del escroto" }
  ],
  "rama mandibular": [
    { e: "Rama mandibular (ramus mandibulae)", o: "Porción ascendente de la mandíbula, bilateral, en la región parotídeo-maseterina (ángulo/gonion y músculo masetero)", f: "Puente óseo vertical entre el cuerpo mandibular y la base del cráneo a través de la ATM" },
    { e: "Límites", o: "Inferior: ángulo mandibular (gonion); superior: apófisis coronoides (anterior) y cóndilo mandibular (posterior), separadas por la escotadura mandibular; anterior: borde delgado hacia la línea oblicua; posterior: borde grueso en contacto con la parótida", f: "Palanca ósea de la masticación" },
    { e: "Relaciones (lateral a medial)", o: "Piel y platisma → parótida, conducto de Stenon y ramos del nervio facial → masetero → hueso de la rama → fosa infratemporal: foramen mandibular, língula de Spix, paquete alveolar inferior, surco milohioideo, pterigoideo medial, temporal y pterigoideo lateral → carótida externa por el borde posterior", f: "Conduce vasos y nervios entre la cara, la infratemporal y el cuello" },
    { e: "Funciones principales", o: "Cóndilo mandibular (ATM: bisagra y traslación); masetero y pterigoideo medial (elevación); temporal (elevación y retrusión); paquete alveolar inferior (sensibilidad dental, labio inferior y mentón)", f: "Movimientos de apertura/cierre, protrusión, retrusión y lateralidad; trituración de alimentos" },
    { e: "Importancia clínica", o: "Bloqueo del nervio alveolar inferior (língula de Spix); fracturas de cuello del cóndilo y ángulo mandibular; trastornos temporomandibulares y bruxismo; abscesos odontogénicos hacia el espacio pterigomandibular", f: "Anestesia odontológica, traumatología facial y diagnóstico de dolor masticatorio" }
  ],
};
