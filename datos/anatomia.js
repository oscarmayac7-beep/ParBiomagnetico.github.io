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
    { e: "Lóbulos tímicos", o: "Epitelio endodérmico de la 3.ª bolsa faríngea", f: "Maduración y selección de linfocitos T" },
    { e: "Corpúsculos de Hassall", o: "Médula tímica", f: "Diferenciación de células T reguladoras" }
  ],
  "hipófisis": [
    { e: "Adenohipófisis (lóbulo anterior)", o: "Bolsa de Rathke (ectodermo faríngeo)", f: "Secreta GH, prolactina, ACTH, TSH, FSH y LH" },
    { e: "Neurohipófisis (lóbulo posterior)", o: "Diencéfalo (infundíbulo)", f: "Almacena y libera ADH y oxitocina" }
  ],
  "pineal": [
    { e: "Glándula pineal", o: "Techo del diencéfalo (epitálamo)", f: "Secreta melatonina; regula el ritmo circadiano" }
  ],
  "colon (transv.)": [
    { e: "Colon transverso", o: "Continúa del colon ascendente y sigue al descendente", f: "Absorción de agua y electrolitos; tránsito de heces" }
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
    { e: "Colon descendente", o: "Desde el ángulo esplénico hasta el sigmoides", f: "Absorción de agua; almacenamiento y propulsión de heces" }
  ],
  "corazón": [
    { e: "Aurículas y ventrículos", o: "Venas cavas y pulmonares → arteria aorta y pulmonar", f: "Bombea la sangre a la circulación pulmonar y sistémica" },
    { e: "Válvulas cardíacas", o: "Entre aurículas y ventrículos; a la salida de grandes vasos", f: "Impiden el reflujo sanguíneo" }
  ],
  "occipital": [
    { e: "Hueso occipital", o: "Base y parte posterior del cráneo", f: "Protege el cerebelo y el bulbo raquídeo; articula con C1" }
  ],
  "páncreas": [
    { e: "Páncreas (glándula mixta)", o: "Retroperitoneal (salvo la cola), a la altura de L1-L2, del duodeno al bazo", f: "Secreción exocrina (enzimas y bicarbonato) y endocrina (insulina, glucagón)" },
    { e: "Porciones", o: "Cabeza con proceso unciforme, cuello, cuerpo y cola", f: "La cola es intraperitoneal y móvil, dentro del ligamento esplenorrenal" },
    { e: "Conductos", o: "Wirsung → ampolla de Vater (papila mayor); Santorini → papila menor", f: "Transportan el jugo pancreático al duodeno" },
    { e: "Importancia clínica", o: "Pancreatitis aguda y crónica, cáncer de páncreas, diabetes", f: "La autodigestión y la obstrucción ductal causan inflamación y dolor" }
  ],
  "apéndice": [
    { e: "Apéndice cecal", o: "Fondo del ciego", f: "Tejido linfoide asociado al intestino" }
  ],
  "duodeno": [
    { e: "Duodeno (4 porciones)", o: "1.ª bulbo (5 cm), 2.ª descendente (7-10 cm), 3.ª horizontal (6-8 cm) y 4.ª ascendente (5 cm)", f: "Primera porción del intestino delgado; recibe bilis y jugo pancreático" },
    { e: "Desembocadura biliar y pancreática", o: "Colédoco y conducto pancreático en la papila duodenal mayor de la 2.ª porción", f: "Neutraliza el quimo ácido y emulsiona las grasas" },
    { e: "Funciones", o: "Bicarbonato pancreático, moco alcalino, enzimas y bilis", f: "Digestión química intensiva y absorción de hierro y calcio" }
  ],
  "bulbo": [
    { e: "Médula oblongada", o: "Continúa la médula espinal hacia el puente", f: "Centros de respiración, presión arterial y reflejos vitales" }
  ],
  "cabeza de páncreas": [
    { e: "Cabeza del páncreas", o: "Porción derecha, encajada en el marco duodenal; retroperitoneal, a la altura de L2", f: "Recolecta el jugo pancreático antes de su salida al intestino" },
    { e: "Proceso unciforme", o: "Prolongación medial e inferior que pasa por detrás de los vasos mesentéricos superiores", f: "Referencia anatómica de la cabeza pancreática" },
    { e: "Conductos que la atraviesan", o: "Colédoco distal, conducto pancreático principal (Wirsung) y accesorio (Santorini)", f: "Convergencia ductal hacia la ampolla hepatopancreática" },
    { e: "Importancia clínica", o: "Cáncer de cabeza de páncreas (60-70 % de los adenocarcinomas), pancreatitis del surco, cirugía de Whipple", f: "Comprime la vía biliar y produce ictericia obstructiva indolora" }
  ],
  "mastoides": [
    { e: "Apófisis mastoides", o: "Porción petrosa del hueso temporal", f: "Inserción muscular y neumatización del oído medio" }
  ],
  "parietal": [
    { e: "Hueso parietal", o: "Bóveda craneal, entre frontal y occipital", f: "Protege los hemisferios cerebrales" }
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
    { e: "Huesos del carpo", o: "Radio y cúbito → metacarpos", f: "Movilidad y estabilidad de la mano" }
  ],
  "oído": [
    { e: "Oído externo, medio e interno", o: "Pabellón auricular → nervio vestibulococlear", f: "Audición y equilibrio" }
  ],
  "vejiga": [
    { e: "Vejiga urinaria", o: "Uréteres → uretra", f: "Almacena la orina hasta la micción" }
  ],
  "cola de páncreas": [
    { e: "Cola del páncreas", o: "Extremo izquierdo, intraperitoneal y móvil, en el hipocondrio izquierdo (T12-L1)", f: "Única porción móvil del páncreas, envuelta por el ligamento esplenorrenal" },
    { e: "Relaciones vasculares", o: "Arteria y vena esplénica, que entran y salen del bazo", f: "Contacto directo con el hilio esplénico" },
    { e: "Función endocrina predominante", o: "Mayor densidad de islotes de Langerhans: insulina (beta), glucagón (alfa) y somatostatina (delta)", f: "Regulación de la glucosa en sangre" },
    { e: "Importancia clínica", o: "Lesión en esplenectomía, tumores neuroendocrinos y pseudoquistes hacia el bazo", f: "Puede lesionarse al extirpar el bazo" }
  ],
  "colon (asc.)": [
    { e: "Colon ascendente", o: "Ciego → ángulo hepático", f: "Absorción de agua y electrolitos" }
  ],
  "lengua": [
    { e: "Músculos linguales", o: "Suelo de la boca, hueso hioides y mandíbula", f: "Gusto, masticación, deglución y habla" }
  ],
  "nervio inguinal": [
    { e: "Nervio ilioinguinal", o: "Rama de L1 → región inguinal y genital", f: "Sensibilidad de la ingle y escroto/labios mayores" }
  ],
  "ombligo": [
    { e: "Cicatriz umbilical", o: "Resto del cordón umbilical", f: "Punto de referencia abdominal; cicatriz fibrosa" }
  ],
  "plexo cervical": [
    { e: "Plexo cervical", o: "Ramas anteriores de C1-C4", f: "Inervación de cuello, diafragma (nervio frénico) y piel" }
  ],
  "sacro": [
    { e: "Hueso sacro", o: "Columna lumbar → cóccix", f: "Transmite la carga del tronco a la pelvis" }
  ],
  "temporal (izq.)": [
    { e: "Hueso temporal", o: "Lateral del cráneo", f: "Protege el oído y articula con la mandíbula" }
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
    { e: "Mediastino", o: "Entre ambos pulmones", f: "Aloja corazón, timo, tráquea, esófago y grandes vasos" }
  ],
  "pleura": [
    { e: "Pleura visceral y parietal", o: "Reviste el pulmón y la cavidad torácica", f: "Lubricación y presión negativa para la respiración" }
  ],
  "tiroides": [
    { e: "Glándula tiroides", o: "Cuello, delante de la tráquea", f: "Secreta T3 y T4; regula el metabolismo" }
  ],
  "útero": [
    { e: "Cuerpo y cuello uterinos", o: "Trompas → vagina", f: "Implantación y gestación; menstruación" }
  ],
  "válvula iliocecal": [
    { e: "Válvula ileocecal", o: "Íleon → ciego", f: "Evita el reflujo del contenido del colon al intestino delgado" }
  ],
  "ano": [
    { e: "Canal anal y esfínteres", o: "Recto → exterior", f: "Continencia y defecación" }
  ],
  "clítoris": [
    { e: "Clítoris", o: "Vulva, por delante de la uretra", f: "Órgano eréctil con función sensitiva" }
  ],
  "hiato esofágico": [
    { e: "Hiato esofágico", o: "Diafragma posterior a la altura de T10, por delante del hiato aórtico", f: "Comunica el tórax y el abdomen para el paso del esófago" },
    { e: "Estructuras que lo atraviesan", o: "Esófago, troncos vagales anterior y posterior, ramas esofágicas de los vasos gástricos izquierdos y vasos linfáticos", f: "Paso del tubo digestivo y de la inervación parasimpática" },
    { e: "Ligamento frenoesofágico (membrana de Laimer)", o: "Une el esófago a los bordes del hiato", f: "Permite el deslizamiento vertical en la deglución y la respiración, e impide que el estómago ascienda" },
    { e: "Pinza diafragmática", o: "Pilar derecho del diafragma alrededor del esófago distal", f: "Refuerza la barrera antirreflujo junto con el cardias" },
    { e: "Importancia clínica", o: "Hernia hiatal (deslizamiento tipo I y paraesofágica tipo II) y ERGE", f: "El ascenso de la unión gastroesofágica favorece el reflujo ácido" }
  ],
  "nervio vago": [
    { e: "Nervio vago (X par craneal)", o: "Bulbo raquídeo → vísceras torácicas y abdominales", f: "Función parasimpática: digestión, frecuencia cardíaca y respiración" }
  ],
  "pómulo": [
    { e: "Hueso cigomático", o: "Cara lateral, con maxilar y frontal", f: "Protección del ojo y punto de inserción muscular" }
  ],
  "pulmón": [
    { e: "Lóbulos pulmonares", o: "Bronquios principales → alveolos", f: "Intercambio gaseoso (hematosis)" }
  ],
  "suprarrenal": [
    { e: "Glándula suprarrenal (adrenal)", o: "Retroperitoneal, T11-T12, sobre el polo superior renal, dentro de la fascia de Gerota", f: "Órgano endocrino par" },
    { e: "Corteza suprarrenal", o: "Zonas glomerular, fascicular y reticular", f: "Aldosterona (sodio y presión), cortisol (glucosa e inflamación) y andrógenos" },
    { e: "Médula suprarrenal", o: "Células cromafines (ganglio simpático modificado)", f: "Adrenalina y noradrenalina para la respuesta al estrés" }
  ],
  "temporal": [
    { e: "Hueso temporal", o: "Lateral del cráneo", f: "Protege el oído y articula con la mandíbula" }
  ],
  "uretra": [
    { e: "Uretra", o: "Vejiga → exterior", f: "Conduce la orina durante la micción" }
  ],
  "vagina": [
    { e: "Canal vaginal", o: "Útero → vulva", f: "Canal del parto y salida del flujo menstrual" }
  ],
  "atlas": [
    { e: "Vértebra C1", o: "Base del cráneo → axis (C2)", f: "Sostiene el cráneo y permite el movimiento de la cabeza" }
  ],
  "cóccix": [
    { e: "Hueso cóccix", o: "Extremo inferior del sacro", f: "Inserción de músculos y ligamentos pelvianos" }
  ],
  "cresta iliaca": [
    { e: "Cresta ilíaca", o: "Borde superior del ilion", f: "Inserción muscular y referencia anatómica" }
  ],
  "diafragma": [
    { e: "Diafragma", o: "Separa tórax y abdomen; se inserta en la xifoides, los seis últimos cartílagos costales y L1-L3", f: "Principal músculo de la respiración" },
    { e: "Centro tendinoso y cúpulas", o: "Aponeurosis central con cúpula derecha (más alta, sobre el hígado) e izquierda", f: "Moviliza la respiración y regula presiones toracoabdominales" },
    { e: "Aberturas principales", o: "Foramen de la vena cava (T8), hiato esofágico (T10) e hiato aórtico (T12)", f: "Paso de cava inferior, esófago y vagos, aorta y conducto torácico" },
    { e: "Inervación", o: "Nervios frénicos derecho e izquierdo (C3-C5)", f: "Control motor de la respiración" }
  ],
  "ovario": [
    { e: "Ovario", o: "Pelvis, a ambos lados del útero", f: "Producción de óvulos y hormonas sexuales" }
  ],
  "paratiroides": [
    { e: "Glándulas paratiroides", o: "Cara posterior de la tiroides", f: "Regulan el calcio y el fósforo sanguíneos" }
  ],
  "parótida": [
    { e: "Glándula parótida", o: "Cara, delante del oído → conducto de Stenon", f: "Secreción de saliva serosa" }
  ],
  "pre pineal": [
    { e: "Glándula pineal (región prepineal)", o: "Techo del diencéfalo, delante de la pineal", f: "Secreta melatonina; regula el ritmo circadiano" }
  ],
  "trocanter mayor": [
    { e: "Trocánter mayor del fémur", o: "Cara lateral del fémur proximal", f: "Inserción de glúteos y rotadores; movimiento de cadera" }
  ],
  "sien": [
    { e: "Región temporal", o: "Hueso temporal, lateral del cráneo", f: "Protección del lóbulo temporal y paso de la arteria temporal" }
  ],
  "deltoides": [
    { e: "Músculo deltoides", o: "Clavícula, acromion y escápula → húmero", f: "Abducción y rotación del brazo" }
  ],
  "ganglios mesentéricos": [
    { e: "Ganglios mesentéricos", o: "Entre las hojas del mesenterio, a lo largo de los vasos mesentéricos; 100-150 nódulos", f: "Drenaje linfático del intestino delgado" },
    { e: "Niveles", o: "Yuxtaintestinales, intermedios y centrales (raíz del mesenterio)", f: "Confluyen en el tronco linfático intestinal" },
    { e: "Funciones", o: "Filtran bacterias, virus y antígenos y regulan la tolerancia a la microbiota", f: "Defensa inmunológica intestinal" }
  ],
  "interiliaco": [
    { e: "Región interilíaca", o: "Entre ambas crestas ilíacas", f: "Zona de referencia de la pelvis" }
  ],
  "ojo": [
    { e: "Globo ocular", o: "Órbita; nervio óptico hacia el encéfalo", f: "Visión" }
  ],
  "punta de páncreas": [
    { e: "Punta de páncreas (extremo distal de la cola)", o: "Hipocondrio izquierdo, T12-L1, por delante del riñón izquierdo, dentro del ligamento esplenorrenal", f: "Porción terminal móvil e intraperitoneal de la glándula" },
    { e: "Funciones", o: "Mayor densidad de islotes de Langerhans; acinos que inician el conducto pancreático principal", f: "Alta actividad endocrina y origen del drenaje exocrino" },
    { e: "Importancia clínica", o: "Lesión en cirugía esplénica y tumores neuroendocrinos", f: "Puede dañarse al extirpar el bazo" }
  ],
  "recto": [
    { e: "Recto", o: "Sigma → conducto anal", f: "Almacena las heces antes de la defecación" }
  ],
  "uretero": [
    { e: "Uréter (uretero)", o: "Conducto muscular par de 25-30 cm, retroperitoneal, de la pelvis renal a la vejiga", f: "Conduce la orina por peristalsis" },
    { e: "Porciones", o: "Abdominal, pélvica e intramural", f: "Trayecto desde el riñón hasta el trígono vesical" },
    { e: "Importancia clínica", o: "Litiasis ureteral y cólico renal", f: "Los cálculos se impactan en los estrechamientos" }
  ],
  "bulbo raquídeo": [
    { e: "Médula oblongada", o: "Continúa la médula espinal hacia el puente", f: "Centros de respiración, presión arterial y reflejos vitales" }
  ],
  "bursa": [
    { e: "Bursa sinovial", o: "Entre tendón y hueso", f: "Reduce la fricción en el movimiento" }
  ],
  "calcáneo": [
    { e: "Calcáneo", o: "Hueso del tarso, en el talón", f: "Soporte del peso e inserción del tendón de Aquiles" }
  ],
  "ceja": [
    { e: "Región superciliar", o: "Arco superciliar del hueso frontal", f: "Protección ocular y expresión facial" }
  ],
  "cerebelo": [
    { e: "Cerebelo", o: "Fosa posterior, bajo el occipital", f: "Coordinación motora y equilibrio" }
  ],
  "cervical": [
    { e: "Columna cervical", o: "C1 a C7", f: "Sostiene el cráneo y permite el movimiento del cuello" }
  ],
  "costal": [
    { e: "Arcos costales", o: "Costillas → esternón", f: "Protección torácica y mecánica respiratoria" }
  ],
  "esternocleidomastoideo": [
    { e: "Músculo esternocleidomastoideo", o: "Esternón y clavícula → apófisis mastoides", f: "Rotación y flexión del cuello" }
  ],
  "esternón": [
    { e: "Esternón", o: "Línea media anterior del tórax", f: "Protección y unión de las costillas" }
  ],
  "glúteo": [
    { e: "Músculos glúteos", o: "Ilion y sacro → fémur", f: "Extensión y abducción de la cadera" }
  ],
  "retro hepático": [
    { e: "Espacio retrohepático", o: "Detrás del hígado, sobre la vena cava inferior y las venas hepáticas", f: "Aloja la vena cava inferior, las venas hepáticas y la vía biliar" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "interciliar": [
    { e: "Región interciliar", o: "Entre ambas cejas", f: "Zona de referencia facial" }
  ],
  "maxilar superior": [
    { e: "Maxilar superior", o: "Tercio medio de la cara", f: "Sostiene los dientes y forma parte de la órbita" }
  ],
  "palma": [
    { e: "Palma de la mano", o: "Cara anterior de la mano", f: "Prensión y sensibilidad táctil" }
  ],
  "pericardio": [
    { e: "Pericardio", o: "Envuelve el corazón", f: "Protección y lubricación cardíaca" }
  ],
  "pre auricular": [
    { e: "Región preauricular", o: "Delante del pabellón auricular", f: "Referencia anatómica y ganglios linfáticos" }
  ],
  "arco cigomático": [
    { e: "Arco cigomático", o: "Temporal + cigomático", f: "Protección y participación en la masticación" }
  ],
  "arco del pie": [
    { e: "Arco plantar", o: "Tarso y metatarsos", f: "Soporte y amortiguación del paso" }
  ],
  "cápsula renal": [
    { e: "Cápsula renal (fibrosa)", o: "Membrana de tejido conectivo denso que cubre la corteza y penetra por el hilio", f: "Protección mecánica del parénquima renal" },
    { e: "Envolturas del riñón", o: "Cápsula fibrosa, cápsula adiposa, fascia renal de Gerota y grasa pararrenal", f: "Amortiguación y fijación del riñón" },
    { e: "Importancia clínica", o: "Rotura capsular y hematoma perirrenal", f: "El traumatismo puede producir hemorragia subcapsular" }
  ],
  "carótida": [
    { e: "Arteria carótida", o: "Cayado aórtico → cabeza y cuello", f: "Riego sanguíneo del encéfalo" }
  ],
  "cervicales": [
    { e: "Columna cervical", o: "C1 a C7", f: "Sostiene el cráneo y permite el movimiento del cuello" }
  ],
  "cervical 1": [
    { e: "Atlas (C1)", o: "Base del cráneo → axis (C2)", f: "Sostiene el cráneo y permite el movimiento de la cabeza" }
  ],
  "codo": [
    { e: "Articulación del codo", o: "Húmero + radio y cúbito", f: "Flexoextensión y pronosupinación" }
  ],
  "1ra. costilla": [
    { e: "Primera costilla", o: "T1 → esternón", f: "Protección y mecánica respiratoria" }
  ],
  "costohepático": [
    { e: "Receso costohepático", o: "Entre las costillas y la cara superior del hígado", f: "Espacio de referencia anatómica donde se proyecta la vía biliar" },
    { e: "Relación con las vías biliares", o: "Hígado → conductos hepáticos → hepático común → colédoco → duodeno", f: "La bilis producida en el hígado se conduce hacia el intestino" }
  ],
  "cuádriceps": [
    { e: "Músculo cuádriceps", o: "Ilion y fémur → rótula", f: "Extensión de la rodilla" }
  ],
  "pectoral": [
    { e: "Músculos pectorales", o: "Esternón y clavícula → húmero", f: "Aducción y flexión del brazo" }
  ],
  "trapecio": [
    { e: "Músculo trapecio", o: "Occipital y C7 → escápula", f: "Elevación y retracción de la escápula" }
  ],
  "dorsal 4": [
    { e: "Vértebra dorsal 4 (T4)", o: "Columna torácica", f: "Soporte, protección medular y movilidad del tronco" }
  ],
  "dorsal 5": [
    { e: "Vértebra dorsal 5 (T5)", o: "Columna torácica", f: "Soporte, protección medular y movilidad del tronco" }
  ],
  "lumbar 4": [
    { e: "Vértebra lumbar 4 (L4)", o: "Columna lumbar", f: "Soporte de carga y movilidad del tronco" }
  ],
  "ciego": [
    { e: "Ciego", o: "Íleon → colon ascendente", f: "Recibe el quilo y absorbe agua" }
  ],
  "espina del homóplato": [
    { e: "Espina de la escápula", o: "Cara posterior de la escápula", f: "Inserción de músculos del hombro" }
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
    { e: "Músculo poplíteo", o: "Fémur → tibia", f: "Flexión de la rodilla" }
  ],
  "próstata": [
    { e: "Glándula prostática", o: "Bajo la vejiga, rodea la uretra", f: "Secreción del líquido seminal" }
  ],
  "seno a ventricular": [
    { e: "Seno ventricular", o: "Cavidad cardíaca", f: "Aloja sangre en el corazón" }
  ],
  "supraciliar": [
    { e: "Región supraciliar", o: "Hueso frontal", f: "Referencia facial" }
  ],
  "tensor fascia lata": [
    { e: "Músculo tensor de la fascia lata", o: "Ilion → tibia", f: "Abducción y flexión de la cadera" }
  ],
  "amígdala cerebral": [
    { e: "Amígdala cerebral", o: "Lóbulo temporal", f: "Procesamiento de emociones y memoria" }
  ],
  "aquiles": [
    { e: "Tendón de Aquiles", o: "Gemelos y sóleo → calcáneo", f: "Flexión plantar del pie" }
  ],
  "caliz renal": [
    { e: "Cálices renales", o: "En el seno renal (retroperitoneal, T12-L3): 7-14 cálices menores y 2-3 mayores", f: "Inicio de las vías urinarias" },
    { e: "Funciones", o: "Recogen la orina de las papilas, la propulsan por peristalsis y están revestidos de urotelio", f: "Evitan el reflujo y la reabsorción de desechos" },
    { e: "Importancia clínica", o: "Litiasis renal y hidronefrosis", f: "La obstrucción dilata los cálices y la pelvis renal" }
  ],
  "cava": [
    { e: "Vena cava", o: "Cuerpo → corazón", f: "Retorno venoso al corazón" }
  ],
  "conducto espermático": [
    { e: "Conducto deferente", o: "Epidídimo → uretra", f: "Transporte de espermatozoides" }
  ],
  "conducto de páncreas": [
    { e: "Conducto pancreático principal (Wirsung)", o: "Nace en la cola, recorre cuerpo y cuello, gira en la cabeza y se une al colédoco", f: "Transporta el jugo pancreático hacia la ampolla hepatopancreática" },
    { e: "Conducto pancreático accesorio (Santorini)", o: "Canal secundario de la cabeza que desemboca en la papila duodenal menor", f: "Drena la parte anterior y superior de la cabeza" },
    { e: "Funciones", o: "Transporte de enzimas, secreción de agua y bicarbonato (pH ~8), regulación por secretina y colecistoquinina", f: "Neutraliza el quimo ácido y digiere nutrientes" },
    { e: "Importancia clínica", o: "Pancreatitis obstructiva, litiasis ductal y páncreas divisum", f: "La obstrucción eleva la presión intraductal y activa las enzimas" }
  ],
  "contraciego": [
    { e: "Válvula ileocecal", o: "Íleon → ciego", f: "Evita el reflujo al intestino delgado" }
  ],
  "coronarias": [
    { e: "Arterias coronarias", o: "Aorta → miocardio", f: "Riego sanguíneo del corazón" }
  ],
  "costal anterior": [
    { e: "Arcos costales anteriores", o: "Costillas → esternón", f: "Protección torácica" }
  ],
  "empeine": [
    { e: "Empeine", o: "Dorso del pie", f: "Soporte y movimiento del pie" }
  ],
  "escápula": [
    { e: "Escápula", o: "Tórax posterior", f: "Inserción muscular y movilidad del hombro" }
  ],
  "hueco de garganta": [
    { e: "Fosa supraesternal", o: "Cuello, base del cuello", f: "Referencia anatómica" }
  ],
  "lacrimal": [
    { e: "Glándula lagrimal", o: "Órbita", f: "Lubricación ocular" }
  ],
  "laringe": [
    { e: "Laringe", o: "Cuello", f: "Fonación y paso del aire" }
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
    { e: "Porta hepática (hilio hepático)", o: "Hendidura transversal en la cara inferior del hígado", f: "Permite el paso de vasos sanguíneos, conductos biliares, nervios y vasos linfáticos hacia y desde el hígado" },
    { e: "Contenido del hilio", o: "Vena porta hepática, arteria hepática propia, conductos hepáticos, vasos linfáticos y nervios hepáticos", f: "Entrada de sangre y salida de bilis, linfa y nervios" }
  ],
  "vena porta": [
    { e: "Vena porta hepática", o: "Unión de las venas esplénica y mesentérica superior", f: "Lleva al hígado sangre rica en nutrientes absorbidos del tubo digestivo (~75 % del flujo sanguíneo hepático)" },
    { e: "Porta hepática (hilio hepático)", o: "Hendidura en la cara inferior del hígado", f: "Punto de entrada de la vena porta, la arteria hepática y los nervios, y de salida de los conductos biliares" }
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
    { e: "Uréter", o: "Conducto muscular par de 25-30 cm, retroperitoneal, de la pelvis renal a la vejiga", f: "Conduce la orina por peristalsis" },
    { e: "Porciones", o: "Abdominal (sobre el psoas), pélvica (cruza los vasos ilíacos) e intramural (trígono vesical)", f: "Trayecto anatómico de referencia" },
    { e: "Estrechamientos fisiológicos", o: "Unión pieloureteral, cruce de los vasos ilíacos y unión ureterovesical", f: "Puntos donde se enclavan los cálculos" }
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
};
