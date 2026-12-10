import { GraphicPlate, NodeDocumentContent } from '../types/canvas';

const PDF_HALLAZGOS =
  'Revista - Hallazgos Propuesta Plan Regulador Montes de Oca_compressed_compressed (1).pdf';

function findingPlate(
  id: string,
  code: string,
  pageNumber: number,
  title: string,
  caption?: string
): GraphicPlate {
  return {
    id,
    code,
    title,
    src: `/assets/hallazgos/p${String(pageNumber).padStart(3, '0')}.webp`,
    pageRef: `pág. ${pageNumber}`,
    sourceFile: PDF_HALLAZGOS,
    caption,
  };
}

export const FINDINGS_DOCUMENT_CONTENT: Record<
  '1.1' | '1.2' | '1.3' | '1.4' | '1.5' | '1.6',
  NodeDocumentContent
> = {
  '1.1': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 9–16',
    cardHighlights: [
      'Tabla 9 (10 incentivos) y Art. 12 Retiros (Regl. Zonificación)',
      'Contraste FBC: Chattanooga (EE.UU.) · Kayden (2000), 503 POPS',
      'Efecto: discontinuidad del borde urbano y medianeras expuestas',
    ],
    sections: [
      {
        id: 'h1-portada-alcance',
        title: 'Hallazgo 01 — Discontinuidad del frente urbano como resultado de la implementación de incentivos',
        meta: 'H1T0_p09 · Revista de Hallazgos · pág. 9 (Índice: pág. 10)',
        paragraphs: [
          'Título oficial del hallazgo: «Discontinuidad del frente urbano como resultado de la implementación de incentivos». Forma parte del desarrollo lineal de 5 etapas establecido en la Metodología (pág. 7): Evidencia normativa → ¿Qué resultado permite? → ¿Dónde aparece el problema? → Contraste FBC → Conclusión del hallazgo.',
        ],
      },
      {
        id: 'h1-evidencia-normativa',
        title: '01. Evidencia normativa — Tabla 9 y Figura 2 (Reglamento de Renovación Urbana)',
        meta: 'H1T1_p10–12 · Propuesta de Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo, págs. 28–30',
        paragraphs: [
          'En este hallazgo la disposición principal es la Tabla 9 de la Propuesta de Reglamento de Renovación Urbana e Instrumentos de Gestión del Suelo (págs. 29–30), la cual define las prácticas incentivables aplicables en las zonas de Renovación Urbana. Para cada práctica describe la contraprestación que debe aportar el desarrollo, el factor de cambio según el transecto y las zonas en que aplica. A cambio de cada contraprestación, el beneficio se otorga principalmente en pisos adicionales.',
          'Relación cuantitativa directa para el desarrollador: la norma fija indicadores exactos para conceder pisos adicionales (p. ej., ceder al menos 2 m de retiro frontal o incorporar una galería interior de al menos 3 m otorga 1 o 2 pisos adicionales; la arborización exige 1 árbol cada 8 m o 1 banca cada 12 m). Cumplimiento por métricas aisladas, no por forma urbana: valida la contraprestación si cumple dimensiones mínimas de superficie, profundidad o mobiliario, pero no exige un arquetipo espacial tridimensional predeterminado.',
          'Resultado indeterminado: dos proyectos conformes con la norma pueden recibir el mismo incentivo y producir espacios urbanos opuestos en geometría, carácter, permeabilidad y experiencia peatonal.',
        ],
        bullets: [
          {
            lead: 'Variables clave omitidas por la norma (pág. 12)',
            text: '1) La configuración espacial completa del espacio cedido · 2) La frecuencia de accesos y la relación con los locales de planta baja · 3) La continuidad del frente comercial respecto a la acera · 4) El régimen operativo, ya que las galerías solo exigen libre tránsito en «horario extendido», sin definir horario ni normas de cierre.',
          },
        ],
        tables: [
          {
            title: 'H1T1 · Tabla 9. Incentivos aplicables en zonas de Renovación Urbana (págs. 10–11)',
            headers: ['Incentivo', 'Descripción / Contraprestación normativa', 'Factor según transecto', 'Zonas Renov. Urbana'],
            rows: [
              [
                'Frente privado de uso público abierto (espacio urbano frontal)',
                'Además del retiro normativo (Art. 12 Regl. Zonificación), ceder al menos 2 m de frente privado para disfrute público. Sin cierre físico ni visual; verde, iluminado y con mantenimiento; sin antejardín ni estacionamientos; establece la nueva línea de construcción.',
                'T1–T3: No aplica · T4–T6: 2 m = 1 piso extra',
                '2 m = 2 pisos extra',
              ],
              [
                'Galería interior como espacio urbano',
                'Corredor interno entre dos frentes de acceso, ancho mínimo 3 m. Circulación libre (solo mobiliario urbano), libre tránsito en horario extendido. Solo vías primarias y secundarias; proporción entre predio y ancho.',
                'T1–T3: No aplica · T4–T5: 1 piso extra · T6: 2 pisos extra',
                '2 pisos extra',
              ],
              [
                'Primera planta uso institucional o comunal',
                'Desarrollos que conciban al menos 4% del área bruta construida para usos institucionales o comunales (según tabla de usos).',
                'T1–T3: No aplica · T4–T5: 1 piso extra · T6: 2 pisos extra',
                '2 pisos extra',
              ],
              [
                'Esquina activa',
                'Recorte y apertura de la esquina del predio para conformar una plazoleta de acceso libre para el uso más público del proyecto.',
                'T1–T3: No aplica · T4–T5: 1 piso extra · T6: 2 pisos extra',
                '2 pisos extra',
              ],
              [
                'Arte público o hito urbano (escultura, mural, instalación)',
                'Arte público visible y asequible integrado al espacio de uso público del proyecto. Volumen mínimo: 8 m³. Área mínima: 30 m².',
                'T1–T4: No aplica · T5: 1 piso extra · T6: 2 pisos extra',
                '2 pisos extra',
              ],
              [
                'Mobiliario urbano y arborización de calle',
                '1 árbol de copa > 4 m² en madurez c/8 m lineales de frente + 1 banca con luminaria peatonal c/12 m lineales de frente. Especies según reglamento de espacio público y paisaje.',
                'T1–T3: No aplica · T4–T5: 1 piso extra · T6: 2 pisos extra',
                '2 pisos extra',
              ],
              [
                'Retranqueo',
                'Retranqueos de al menos 2 m a partir del cuarto piso; repetible en un nivel superior hasta un máximo de dos retranqueos (masa percibida, confort y mitigación de viento).',
                'T1–T3: No aplica · T4–T6: 1 piso extra',
                '1,5 pisos extra',
              ],
              [
                'Usos mixtos (2 o más) en planta baja',
                'Dos o más usos con fachada blanda (evitar fachada ciega), p. ej. planta baja comercial y segundo piso residencial. Cesión institucional no computa.',
                'T1–T2: No aplica · T3–T6: 1 piso extra',
                '1,5 pisos extra',
              ],
              [
                'Incentivo para lotes de máx. 240 m²',
                'Aplicable a lotes de máximo 240 m². Generación eléctrica y manejo de aguas pluviales.',
                'Todos: 1 piso adicional',
                '2 pisos adicionales',
              ],
              [
                'Cesión de espacio público para condominios y (extramuro)',
                'Cesión de un 50% adicional a lo normativo en área pública para el mejoramiento del entorno urbano in situ.',
                'T1–T3: No aplica (en continuación de tabla)',
                'Doble normativo = 2',
              ],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h1-g1',
            code: 'H1G1_p10–12',
            label: 'Tabla 9 oficial y Figura 2 — Los 10 incentivos en zonas de Renovación Urbana',
            pageRef: 'págs. 10–12',
            description: 'Tablas originales de Reglamento de Renovación Urbana (págs. 29–30) y lámina comparativa de 10 prácticas (Figura 2, págs. 28–30).',
            media: [
              findingPlate('h1-p010', 'H1G1-A', 10, 'Tabla 9 — Incentivos aplicables en zonas de Renovación Urbana (1–5)'),
              findingPlate('h1-p011', 'H1G1-B', 11, 'Tabla 9 — Incentivos aplicables en zonas de Renovación Urbana (6–10)'),
              findingPlate('h1-p012', 'H1G1-C', 12, 'Figura 2 — Comparativa gráfica de los 10 incentivos y métricas'),
            ],
          },
        ],
      },
      {
        id: 'h1-resultado',
        title: '02. ¿Qué resultado permite? — Un mismo frente urbano con distintas prácticas',
        meta: 'H1T2_p13 · Simulación con base en Tabla 9, pág. 13',
        paragraphs: [
          'La simulación aplica la norma sobre un mismo frente urbano, en el que cada parcela adopta una condición distinta dentro del sistema de incentivos. Las parcelas que aplican incentivos pueden desarrollarse plenamente conformes con la norma y recibir pisos adicionales, pero cada una resuelve de forma distinta su relación con la acera, como muestran las vistas peatonales de las condiciones 1, 4 y 5.',
        ],
        bullets: [
          { lead: 'Condición 1', text: 'Esquina activa.' },
          { lead: 'Condición 2', text: 'Sin incentivos.' },
          { lead: 'Condición 3', text: 'Galería interna.' },
          { lead: 'Condición 4', text: 'Retiro cedible y arte público.' },
          { lead: 'Condición 5', text: 'Arborización de calle.' },
        ],
        graphicSlots: [
          {
            id: 'slot-h1-g2',
            code: 'H1G2_p13',
            label: 'Axonometría de simulación (condiciones 1 a 5) y vistas peatonales (1, 4 y 5)',
            pageRef: 'pág. 13',
            description: 'Elaboración propia con base en la Tabla 9 del Reglamento de Renovación Urbana.',
            media: [
              findingPlate('h1-p013', 'H1G2', 13, 'Simulación de frente urbano con prácticas incentivables (1–5) y vistas peatonales'),
            ],
          },
        ],
      },
      {
        id: 'h1-problema',
        title: '03. ¿Dónde aparece el problema? — Art. 12, Retiros, Reglamento de Zonificación',
        meta: 'H1T3_p14 · La contraprestación espacial no queda definida con igual previsibilidad, pág. 14',
        paragraphs: [
          'El espacio público generado depende parcialmente de decisiones particulares del desarrollador. Al aplicar los incentivos parcela por parcela, el retiro obligatorio se combina con retiros por incentivos de distinta profundidad, produciendo discontinuidad imprevisible del borde urbano y potencial aparición de medianeras expuestas entre propiedades.',
        ],
        bullets: [
          {
            lead: '1. Discontinuidad imprevisible del borde urbano',
            text: 'Alternancia irregular entre retiro obligatorio y retiros por incentivos a lo largo de la acera (ver Vista 1).',
          },
          {
            lead: '2. Potencial aparición de medianeras expuestas entre propiedades',
            text: 'Diferencias de profundidad entre lotes adyacentes dejan muros medianeros visibles hacia el espacio público.',
          },
          {
            lead: '3. Discontinuidad en tratamiento de superficie (Art. 12)',
            text: 'El Artículo 12 del Reglamento de Zonificación establece que «al menos un 60% de esta porción accesible corresponderá a área verde», mientras que el porcentaje restante podrá resolverse con adoquines, zacate block u otros materiales que no impermeabilicen el total de la superficie. Como cada proyecto define esa distribución, el tratamiento del suelo frente a la acera cambia de una parcela a otra.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h1-g3',
            code: 'H1G3_p14',
            label: 'Planta de retiros por incentivo vs. obligatorio y Vista 1 de efectos (1, 2 y 3)',
            pageRef: 'pág. 14',
            description: 'Señala calzada, franja verde, acera, medianeras entre propiedades y variación de superficie.',
            media: [
              findingPlate('h1-p014', 'H1G3', 14, 'Art. 12 Retiros — Planta comparativa y Vista 1 (borde, medianeras y superficie)'),
            ],
          },
        ],
      },
      {
        id: 'h1-contraste-fbc',
        title: '04. Contraste FBC — Chattanooga, Tennessee, EE.UU. y Jerold S. Kayden (2000)',
        meta: 'H1T4_p15 · Evidencia teórica POPS y Form-Based Code, pág. 15',
        paragraphs: [
          'En Chattanooga, los edificios se alinean sobre una línea de edificación continua (Build to Line), su ubicación en el lote está definida (Building Placement) y la fachada se relaciona directamente con la acera (Building Frontage), lo que permite anticipar el resultado físico de la calle (Predictable Physical Outcomes).',
          'Evidencia teórica (Referencia: Privately Owned Public Space: The New York City Experience, Jerold S. Kayden, 2000): Kayden y la Comisión de Planificación de Nueva York evaluaron 503 espacios públicos de propiedad privada (POPS), distribuidos en 320 edificios y creados a cambio de bonificaciones de área edificable.',
        ],
        bullets: [
          {
            lead: 'Espacios marginales',
            text: 'El 41% se ubicó sin criterio de contexto, sin mobiliario básico y sin un uso público medible.',
          },
          {
            lead: 'Plazas y galerías',
            text: 'El 63% de las 167 plazas creadas con incentivos automáticos (as-of-right) y el 72% de las galerías resultaron marginales.',
          },
          {
            lead: 'Lugares de destino',
            text: 'Solo el 3% del total logró atraer usuarios del entorno.',
          },
          {
            lead: 'Cumplimiento legal',
            text: 'Cerca de la mitad de los desarrollos no cumplía los requisitos de acceso público, diseño o mantenimiento.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h1-g4',
            code: 'H1G4_p15',
            label: 'Referente urbano Chattanooga, Tennessee, EE.UU. (Build to Line y frente continuo)',
            pageRef: 'pág. 15',
            description: 'Fotografía de calle alineada con acera continua, arbolado y mobiliario.',
            media: [
              findingPlate('h1-p015', 'H1G4', 15, 'Contraste FBC — Chattanooga, Tennessee (Build to Line y Kayden 2000)'),
            ],
          },
        ],
      },
      {
        id: 'h1-conclusion',
        title: '05. Conclusión del hallazgo — Discontinuidad del frente urbano',
        meta: 'H1T5_p16 · Síntesis del hallazgo, pág. 16',
        paragraphs: [
          'Síntesis del hallazgo: DISCONTINUIDAD DEL FRENTE URBANO COMO RESULTADO DE LA IMPLEMENTACIÓN DE INCENTIVOS.',
          'El sistema de incentivos define de manera concreta el beneficio que obtiene el desarrollo, incluidos los pisos adicionales, y establece algunas condiciones cuantitativas para las contraprestaciones. Sin embargo, esas condiciones no predeterminan integralmente la configuración, el funcionamiento, la continuidad y la relación con la planta baja de los espacios urbanos resultantes.',
          'La aplicación parcelaria de los incentivos puede además alejar la actividad comercial de la acera, discontinuar el borde urbano y exponer medianeras, haciendo que una parte de la calidad del espacio resultante dependa de decisiones particulares de cada proyecto.',
        ],
      },
    ],
  },

  '1.2': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 17–26',
    cardHighlights: [
      'Regl. Zonificación Art. 19, Tablas 10–12 (T4, T5, T6) y Art. 3d',
      'Regl. Vialidad Art. 1 y Regl. Fraccionamiento Art. 25 (tapias ≥ 3 m)',
      'Contraste FBC: Aker Brygge, Oslo · Jan Gehl, Cities for People (2010)',
    ],
    sections: [
      {
        id: 'h2-portada-alcance',
        title: 'Hallazgo 02 — Utilización de transectos urbanos como método de zonificación y no como herramienta de planificación urbana',
        meta: 'H2T0_p17 · Revista de Hallazgos · pág. 17 (Índice: pág. 18)',
        paragraphs: [
          'Título oficial del hallazgo: «Utilización de transectos urbanos como método de zonificación y no como herramienta de planificación urbana».',
        ],
      },
      {
        id: 'h2-evidencia-normativa',
        title: '01. Evidencia normativa — Art. 19, Tablas 10–12, Art. 12, Art. 3d y Vialidad Art. 1',
        meta: 'H2T1_p18–21 · Regl. Zonificación (págs. 16, 22, 25, 28, 31, 33, 35), Fraccionamiento Art. 25 y Vialidad Art. 1 (pág. 9)',
        paragraphs: [
          'La propuesta utiliza los transectos como base para diferenciar el carácter y la intensidad de las distintas zonas del cantón (Artículo 19, pág. 25: escala progresiva desde T1 más rurales o naturales hasta T6 altamente urbanizadas). En el área de estudio predominan T4, T5 y T6; aunque permiten condiciones progresivamente más intensas, la comparación de las Tablas 10, 11 y 12 (págs. 31, 33 y 35) muestra que los parámetros no siempre se modifican de manera completamente lineal.',
          'Fórmula de retiro (Art. 12, pág. 22): Retiro = Línea de propiedad (LP) - Línea de construcción (LC). El retiro debe mantenerse como área libre, sin cerramientos como tapias, estacionamiento vehicular ni equipos electromecánicos. Sin embargo, el Reglamento de Fraccionamiento Art. 25 establece que, en caso de haber retiro, se exigirá una barrera visual en la colindancia respectiva no menor a tres metros de altura.',
          'Vinculación vial y reunión de predios: El Reglamento de Vialidad (Art. 1, pág. 9) asocia T6 con rutas nacionales primarias y T5 con calles secundarias, diluyendo la intensidad hacia T1. No obstante, el mapa de zonificación también ubica T5 y T6 dentro de barrios sobre calles de distintas capacidades, y el Art. 3d del Reglamento de Zonificación (pág. 16) dispone que al reunir dos o más predios de distintos transectos se aplicarán los parámetros y usos del transecto más permisivo o superior.',
        ],
        bullets: [
          {
            lead: 'Distribución en mosaico',
            text: 'Los transectos no aparecen siempre como franjas progresivas; T4, T5 y T6 se intercalan en distintas partes del territorio.',
          },
          {
            lead: 'Encuentros directos',
            text: 'En algunos puntos, áreas de T4 colindan directamente con áreas de T6, sin áreas de T5 que funcionen como transición intermedia.',
          },
          {
            lead: 'Una categoría, contextos distintos',
            text: 'T5 y T6 aparecen tanto sobre ejes principales como dentro de sectores barriales, produciendo condiciones muy distintas de accesibilidad, infraestructura, movilidad, espacio público y relación edificio-calle.',
          },
        ],
        tables: [
          {
            title: 'H2T1 · Tablas 10, 11 y 12 — Comparación normativa T6, T5 y T4 (pág. 18)',
            headers: ['Parámetro', 'T6 Núcleo urbano', 'T5 Centro urbano', 'T4 Urbana general'],
            rows: [
              ['Área máxima de manzana', '100 × 100 m', '100 × 100 m', '120 × 120 m'],
              ['Área mínima del lote / Frente del lote', '120 m² / 8 m', '120 m² / 6 m', '120 m² / 9 m'],
              ['Porcentaje de cobertura máxima', '85%', '80%', '75%'],
              ['Retiro frontal / Retiro posterior', '4 m / 3 m', '3 m / 3 m', '3 m / 3 m'],
              ['Retiro lateral con ventana (1p / >5p / >10p / >15p)', '3 m / 4 m / 5 m / 6 m', '3 m / 4 m / 5 m / 6 m', '3 m / 4 m / 5 m / No aplica'],
              ['Adosamiento selectivo y altura', 'Aplica · Ver tabla Alturas', 'Aplica · Ver tabla Alturas', 'Aplica · Ver tabla Alturas'],
              ['Tipos de frente (Voladizo, Galería, Vitrina y toldo / Tapia)', 'Permitido / Tapia: No Permitido', 'Permitido / Tapia: No permitido', 'Permitido / Tapia: No permitido'],
              ['Estacionamiento subterráneo, fuera del lote y posterior', 'Permitido', 'Permitido', 'Permitido'],
              ['Estacionamiento frontal en superficie del terreno', 'No permitido', 'No permitido', 'Permitido para uso residencial'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h2-g1',
            code: 'H2G1_p18–21',
            label: 'Tablas 10–12 (T6, T5, T4), Imagen 1 (línea de construcción definida) y mapa Zonificación–Vialidad',
            pageRef: 'págs. 18–21',
            description: 'Tablas de zonificación T4–T6, gradiente T1–DE (pág. 28) y superposición vial Tipo A/B/C y Ruta 2 sobre T3–T6.',
            media: [
              findingPlate('h2-p018', 'H2G1-A', 18, 'Tablas 10, 11 y 12 — Parámetros T6, T5 y T4 (Regl. Zonificación)'),
              findingPlate('h2-p019', 'H2G1-B', 19, 'Recuadros normativos — Zonificación Art. 19 y 12; Fraccionamiento Art. 25'),
              findingPlate('h2-p020', 'H2G1-C', 20, 'Vialidad Art. 1, Zonificación Art. 3d e Imagen 1 (gradiente T1–DE)'),
              findingPlate('h2-p021', 'H2G1-D', 21, 'Mapa de superposición Zonificación T3–T6 y Jerarquía Vial Tipo A/B/C'),
            ],
          },
        ],
      },
      {
        id: 'h2-resultado',
        title: '02. ¿Qué resultado permite? — Misma clasificación, distintos resultados urbanos',
        meta: 'H2T2_p22–24 · Reglamentos de Vialidad y Zonificación, págs. 22–24',
        paragraphs: [
          'La aplicación de los parámetros permite aumentar la altura, la cobertura y el volumen construido en T5 y T6. Sin embargo, la combinación entre transectos, incentivos, retiros y posibilidades de reunión de predios (Art. 3d, pág. 16) produce configuraciones urbanas diferentes dentro de una misma categoría y hace desaparecer la poca contención cuando un T5 pasa a ser T6. La escala progresiva es prácticamente nula entre transectos, contrario a lo enunciado en el artículo 19.',
          'Desconexión de la fachada (pág. 23): la discontinuidad de la fachada urbana genera espacios residuales y aleja la actividad comercial de la acera cuando los incentivos retiran el edificio. En T4, el uso permitido de parqueos al frente desconecta la fachada de la acera, rompe el ritmo de la calle, debilita la línea de edificación y reduce la seguridad y el atractivo del recorrido a pie.',
          'La intensidad no define por sí sola la forma de la calle (pág. 24): aunque el FBC plantea que el frente continuo define el espacio público (ejemplo: 16th Street Mall en Denver, donde la hilera ininterrumpida de edificios con comercio en planta baja crea un recorrido peatonal continuo y activo), la normativa revisada presenta vacíos físicos en infraestructura y volumetría:',
        ],
        bullets: [
          {
            lead: 'Infraestructura sin integración',
            text: 'Se permite mayor altura y concentración edificatoria en T5 y T6, pero no se define cómo adaptar el tendido eléctrico; postes y cableado aéreo generan conflictos con fachadas y retranqueos.',
          },
          {
            lead: 'Retranqueos sin continuidad',
            text: 'El retranqueo vertical puede aumentar la altura y reducir el impacto volumétrico, pero se aplica como incentivo y sin composición común entre proyectos vecinos.',
          },
          {
            lead: 'Fachadas largas y porosidad limitada',
            text: 'Las fachadas extensas con un solo acceso limitan la porosidad y la articulación de la planta baja con el espacio público.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h2-g2',
            code: 'H2G2_p22–24',
            label: 'Axonometría T3–T6 (Art. 3d), planta de parqueo frontal en T4, alzado de retranqueos y 16th Street Mall (Denver)',
            pageRef: 'págs. 22–24',
            description: 'Secuencia gráfica del colapso de gradiente entre transectos, estacionamientos en frente T4 y cableado aéreo.',
            media: [
              findingPlate('h2-p022', 'H2G2-A', 22, 'Axonometría T3–T6 — Pérdida de escala progresiva por reunión de predios (Art. 3d)'),
              findingPlate('h2-p023', 'H2G2-B', 23, 'Planta y detalle — Retiros por incentivos y parqueo frontal permitido en T4'),
              findingPlate('h2-p024', 'H2G2-C', 24, 'Alzado de tendido aéreo/retranqueos y referente 16th Street Mall, Denver'),
            ],
          },
        ],
      },
      {
        id: 'h2-contraste-fbc',
        title: '03. Contraste FBC — Aker Brygge, Oslo, Noruega (Jan Gehl, 2010)',
        meta: 'H2T3_p25 · Evidencia teórica: Jan Gehl, Cities for People (2010), Island Press, pág. 25',
        paragraphs: [
          'Caso referente: Aker Brygge, Oslo, Noruega (Jan Gehl, 2010, Cities for People). La densidad edificatoria se traduce en continuidad espacial y actividad urbana mediante cuatro principios articulados:',
        ],
        bullets: [
          {
            lead: 'Forma urbana y escala humana',
            text: 'La densidad se articula con plantas bajas comerciales, recorridos peatonales y áreas de estancia; la posición de los edificios delimita el espacio público.',
          },
          {
            lead: 'Building Form Standards',
            text: 'La altura y el volumen se complementan con reglas sobre fachadas, accesos, vanos y plantas bajas para que edificios de mayor escala mantengan relación peatonal.',
          },
          {
            lead: 'Regulating Plan',
            text: 'Las alineaciones y la posición de los edificios responden a una estructura común y no quedan únicamente sujetas a decisiones individuales de cada propiedad.',
          },
          {
            lead: 'Public Realm Standards',
            text: 'Los pavimentos, el mobiliario, la vegetación y las áreas de estancia se coordinan con los accesos y las plantas bajas.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h2-g3',
            code: 'H2G3_p25',
            label: 'Referente Aker Brygge, Oslo, Noruega — Escala humana y planta baja activa',
            pageRef: 'pág. 25',
            description: 'Fotografía de frente continuo de ladrillo, basamento comercial, terrazas y bancas públicas.',
            media: [
              findingPlate('h2-p025', 'H2G3', 25, 'Contraste FBC — Aker Brygge, Oslo (Jan Gehl, 2010)'),
            ],
          },
        ],
      },
      {
        id: 'h2-conclusion',
        title: '04. Conclusión del hallazgo — Descoordinación sobre la forma urbana',
        meta: 'H2T4_p26 · Síntesis del hallazgo, pág. 26',
        paragraphs: [
          'Síntesis del hallazgo: DESCOORDINACIÓN ENTRE DECISIONES QUE DETERMINAN LA FORMA URBANA.',
          'La propuesta incorpora los transectos como base de la zonificación y asigna a T4, T5 y T6 distintos parámetros de uso, cobertura, altura, retiros y estacionamiento. Sin embargo, las decisiones que determinan la forma urbana se distribuyen entre diferentes reglamentos y no coordinan completamente la posición de los edificios, la continuidad de las fachadas, el comportamiento de las plantas bajas ni su relación con el espacio público.',
          'Por ello, una misma clasificación puede producir configuraciones urbanas distintas y no garantiza por sí sola un carácter urbano integral, reconocible y previsible. La regulación por transectos necesita complementarse con reglas de implantación, fachada, volumetría y espacio público que permitan anticipar cómo cada proyecto construye la calle.',
        ],
      },
    ],
  },

  '1.3': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 27–35',
    cardHighlights: [
      'Zonificación Art. 16 y Tabla 8 · Vialidad Art. 14 y 71 · Renovación Tabla 9',
      'Caso A (1 local) vs. Caso B (8 locales en 60 m) y 6 variables omitidas',
      'Contraste FBC: Strøget, Copenhague · Jan Gehl (2010), ritmo 5–7 m',
    ],
    sections: [
      {
        id: 'h3-portada-alcance',
        title: 'Hallazgo 03 — La regulación de transparencia y algunos elementos de fachada no equivale a una regulación integral de frontage',
        meta: 'H3T0_p27 · Revista de Hallazgos · pág. 27 (Índice: pág. 28)',
        paragraphs: [
          'Título oficial del hallazgo: «La regulación de transparencia y algunos elementos de fachada no equivale a una regulación integral de frontage».',
        ],
      },
      {
        id: 'h3-evidencia-normativa',
        title: '01. Evidencia normativa — Art. 16, Tabla 8, Art. 19.1/19.2, Vialidad y Renovación Urbana',
        meta: 'H3T1_p28–30 · Zonificación (págs. 25, 30, 32), Vialidad (págs. 17, 50) y Renovación Urbana (pág. 30)',
        paragraphs: [
          'Aunque los reglamentos reconocen positivamente la importancia de la fachada, la apertura visual y la gestión de accesos, el enfoque es fragmentado: se regulan de manera aislada elementos como transparencia, voladizos o retiros vehiculares. Aplicar exigencias independientes —aunque cumplan porcentajes de vidrio o dimensiones mínimas— deja vacíos críticos sobre el ritmo, la frecuencia de accesos y la interacción real entre edificio y espacio público.',
          'En síntesis, regular acceso vehicular por razones funcionales + regular transparencia + regular determinados elementos de fachada no constituyen necesariamente un sistema de frontage que determine el carácter completo de la relación edificio-espacio público.',
        ],
        bullets: [
          {
            lead: 'Reglamento de Zonificación Art. 16 (pág. 25) — Tipos de frente',
            text: 'A. Voladizo (sin interferir con el espacio público) · B. Vitrina y Toldo (no sobresalir de límites de propiedad ni interferir con el tránsito peatonal) · C. Galería exterior (alineada con fachada, accesibilidad universal, paisaje urbano continuo con amplias aperturas) · D. Tapia (sin comprometer seguridad pública; cerramiento frontal debe dejar 80% de visibilidad después del retiro normativo).',
          },
          {
            lead: 'Reglamento de Zonificación Art. 19.1 (T6, pág. 30) y Art. 19.2 (T5, pág. 32)',
            text: 'T6 fomenta edificaciones adosadas hacia un paisaje urbano continuo con amplias aperturas y alta concentración comercial/peatonal; T5 combina comercio con residencia adosada, oficinas y edificios cívicos previendo presencia significativa de peatones.',
          },
          {
            lead: 'Reglamento de Vialidad y Movilidad Art. 14 (pág. 17) y Art. 71 (pág. 50)',
            text: 'Art. 14: los accesos a predios no deben comprometer la seguridad ni la capacidad operativa de la vía (la Municipalidad puede limitarlos, reubicarlos o condicionarlos). Art. 71: asegurar el parqueo dentro de los límites del predio sin obstaculizar el paso peatonal en la acera.',
          },
          {
            lead: 'Reglamento de Renovación Urbana Tabla 9 (pág. 30)',
            text: 'Fila «Usos mixtos (2 o más) en planta baja»: añade pisos extra (T3–T6: 1; zonas renov.: 1,5) a edificaciones con «fachada blanda (evitar fachada ciega)».',
          },
        ],
        tables: [
          {
            title: 'H3T1 · Tabla 8. Síntesis de disposiciones para frentes de edificaciones (pág. 30)',
            headers: ['Parámetro', 'Voladizo', 'Galería externa', 'Vitrina y toldo', 'Tapia'],
            rows: [
              ['Ancho mínimo', '1,50 m', '3,00 m', 'NA', 'NA'],
              ['Altura', '> 2,40 m', '> 2,40 m', '> 2,20 m', '< 2,00'],
              ['Nota de tabla', 'NA: No aplica', '—', '—', '—'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h3-g1',
            code: 'H3G1_p28–30',
            label: 'Extractos Art. 16, Art. 19.1–19.2, Art. 14/71 Vialidad, Tabla 8 y fila Tabla 9',
            pageRef: 'págs. 28–30',
            description: 'Recortes normativos oficiales que sustentan la fragmentación de reglas de fachada.',
            media: [
              findingPlate('h3-p028', 'H3G1-A', 28, 'Zonificación Art. 16 — Tipos de frente de edificios (Voladizo, Vitrina, Galería, Tapia)'),
              findingPlate('h3-p029', 'H3G1-B', 29, 'Art. 19.1 (T6), Art. 19.2 (T5) y Vialidad Art. 14 y 71'),
              findingPlate('h3-p030', 'H3G1-C', 30, 'Tabla 8 (Frentes de edificaciones) y Tabla 9 («fachada blanda»)'),
            ],
          },
        ],
      },
      {
        id: 'h3-resultado',
        title: '02. ¿Qué resultado permite? — Fachadas ciegas, cortes vehiculares y Caso A vs. Caso B',
        meta: 'H3T2_p31–32 · Planta 1, Vista 2 y comparación de 60 m de fachada, págs. 31–32',
        paragraphs: [
          'El incremento de retiros derivado de incentivos provoca la formación de fachadas ciegas (Vista 2, pág. 31), afectando negativamente la percepción de seguridad del peatón, mientras la regulación de accesos meramente por funcionalidad vehicular interrumpe los flujos peatonales y la activación del frente (Planta 1).',
          'Comparación de dos lotes de 60 m con idénticas exigencias reglamentarias (pág. 32): ambos cumplen la norma, pero producen niveles opuestos de calidad urbana:',
        ],
        tables: [
          {
            title: 'H3T2 · Escenarios equivalentes ante la norma: Caso A vs. Caso B (pág. 32)',
            headers: ['Variable', 'CASO A', 'CASO B'],
            rows: [
              ['Longitud de fachada', '60 m de fachada', '60 m de fachada'],
              ['Fraccionamiento de planta baja', 'Un único establecimiento', '8 locales y entradas'],
              ['Composición visual y acceso', 'Grandes superficies acristaladas', 'Vitrinas pequeñas y frecuentes'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h3-g2',
            code: 'H3G2_p31–32',
            label: 'Planta 1 / Vista 2 (fachada ciega y acceso vehicular) y alzados/perspectivas Caso A vs. Caso B',
            pageRef: 'págs. 31–32',
            description: 'Elaboración propia contrastando interrupción de acera y ritmo de puertas en 60 m.',
            media: [
              findingPlate('h3-p031', 'H3G2-A', 31, 'Planta 1 y Vista 2 — Fachadas ciegas e interrupción peatonal por accesos'),
              findingPlate('h3-p032', 'H3G2-B', 32, 'Alzados y vistas peatonales — Caso A (1 local) vs. Caso B (8 locales en 60 m)'),
            ],
          },
        ],
      },
      {
        id: 'h3-problema',
        title: '03. ¿Dónde aparece el problema? — 6 variables omitidas por el control de transparencia',
        meta: 'H3T3_p33 · Contraste entre objetivos declarados y variables sin determinar, pág. 33',
        paragraphs: [
          'La normativa declara perseguir armonización estética/funcional (Art. 16), evitar fachadas ciegas (Tabla 9), construir un paisaje urbano continuo (Art. 19.1) y promover frentes activos en T5–T6 (Art. 19.2). Sin embargo, al regular únicamente la transparencia, solo se controla la relación visual y quedan sin determinar seis factores necesarios para un espacio público de calidad:',
        ],
        bullets: [
          { lead: 'Factor 1', text: 'Frecuencia de puertas y número de locales.' },
          { lead: 'Factor 2', text: 'Separación entre accesos.' },
          { lead: 'Factor 3', text: 'Continuidad del comercio y relación directa entre puerta y acera.' },
          { lead: 'Factor 4', text: 'Orientación del acceso principal.' },
          { lead: 'Factor 5', text: 'Transición entre propiedad privada y pública.' },
          { lead: 'Factor 6', text: 'Posición del estacionamiento y de accesos vehiculares.' },
        ],
        graphicSlots: [
          {
            id: 'slot-h3-g3',
            code: 'H3G3_p33',
            label: 'Diagrama de los 6 factores omitidos en la interfaz edificio–acera',
            pageRef: 'pág. 33',
            description: 'Esquema con llamadas sobre puertas, separación de accesos, transición privado–pública y rampas.',
            media: [
              findingPlate('h3-p033', 'H3G3', 33, 'Los 6 factores sin determinar por la regulación parcial de transparencia'),
            ],
          },
        ],
      },
      {
        id: 'h3-contraste-fbc',
        title: '04. Contraste FBC — Strøget, Copenhague, Dinamarca (Jan Gehl, 2010)',
        meta: 'H3T4_p34 · Evidencia teórica: Jan Gehl, Cities for People (2010), pág. 34',
        paragraphs: [
          'Jan Gehl comparó en Strøget (Copenhague) tramos de 100 m con frentes activos «tipo A» (locales pequeños y muchas puertas) frente a frentes pasivos o ciegos «tipo E» (muros grandes, parqueos o vidrios sin entrada), demostrando diferencias medibles en comportamiento peatonal. Como referencia normativa, Melbourne exige que al menos el 60% de la fachada en planta baja sea transparente.',
        ],
        bullets: [
          { lead: 'Actividad', text: '7 veces más paradas y actividades frente a los frentes activos.' },
          { lead: 'Atención visual', text: 'El 75% de los peatones giró la cabeza hacia las fachadas activas, contra el 21% en las pasivas.' },
          { lead: 'Permanencia', text: 'El 25% se detuvo a mirar o conversar frente a los frentes activos, contra el 1% en los pasivos.' },
          {
            lead: 'Ritmo de fachada',
            text: '15 a 20 locales y 20 a 25 puertas por cada 100 m (un local cada 5 a 7 m); a 5 km/h genera un estímulo visual nuevo cada 5 segundos.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h3-g4',
            code: 'H3G4_p34',
            label: 'Referente Strøget, Copenhague, Dinamarca — Fachada activa y permanencia peatonal',
            pageRef: 'pág. 34',
            description: 'Vista peatonal de corredor comercial continuo con ritmo frecuente de puertas y vitrinas.',
            media: [
              findingPlate('h3-p034', 'H3G4', 34, 'Contraste FBC — Strøget, Copenhague (Jan Gehl, 2010)'),
            ],
          },
        ],
      },
      {
        id: 'h3-conclusion',
        title: '05. Conclusión del hallazgo — Imprevisibilidad de la calidad del espacio público',
        meta: 'H3T5_p35 · Síntesis del hallazgo, pág. 35',
        paragraphs: [
          'Síntesis del hallazgo: IMPREVISIBILIDAD DE CÓMO SE CONSTITUIRÁ LA CALIDAD DEL ESPACIO PÚBLICO (en pág. 35 impreso como «IMPREVISIBILIDAD DE CÓMO SE CONSTITUIRÁ LA CALIDAD EL ESPACIO PÚBLICO»).',
          'La propuesta incorpora controles sobre transparencia, apertura visual, alineamiento de determinados elementos de fachada y accesos vehiculares; sin embargo, estos controles parciales no constituyen una regulación completa de frontage.',
          'Estos controles no aseguran por sí mismos la frecuencia, intensidad y configuración de la relación funcional entre las actividades de planta baja y la acera. Como resultado, edificaciones que satisfacen parámetros semejantes pueden producir niveles muy diferentes de activación del espacio público.',
        ],
      },
    ],
  },

  '1.4': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 36–43',
    cardHighlights: [
      'Tabla de usos pág. 15, Sec. 27 Transporte B: SI en T5 y T6 (Art. 19.1–19.2)',
      'Parcela esquinera (45 m): 32 m accesos vehiculares = 4.73% Frente Activo',
      'Contraste FBC: Mashpee Commons, MA · Yu et al. (2024), Land 13(12)',
    ],
    sections: [
      {
        id: 'h4-portada-alcance',
        title: 'Hallazgo 04 — Permisibilidad de usos vehiculares interrumpen el carácter urbano y la continuidad peatonal en transectos 5 y 6',
        meta: 'H4T0_p36 · Revista de Hallazgos · pág. 36 (Índice: pág. 37)',
        paragraphs: [
          'Título oficial del hallazgo: «Permisibilidad de usos vehiculares interrumpen el carácter urbano y la continuidad peatonal en transectos 5 y 6».',
        ],
      },
      {
        id: 'h4-evidencia-normativa',
        title: '01. Evidencia normativa — Art. 19.1, Art. 19.2 y Tabla de Usos (Sección 27 Transporte B)',
        meta: 'H4T1_p37 · Propuesta de Reglamento de Zonificación, pág. 15 y págs. 30–32',
        paragraphs: [
          'Los artículos 19.1 y 19.2 del Reglamento de Zonificación describen el carácter peatonal y de espacio público accesible deseado para T5 y T6: el Art. 19.1 define T6 como «Núcleo Urbano» (transecto más denso, mayor altura y variedad de usos, alta concentración comercial, presencia peatonal significativa y transporte colectivo), y el Art. 19.2 define T5 como «Centro Urbano» con presencia significativa de peatones, vitalidad y accesibilidad.',
          'Sin embargo, en la tabla de usos propuestos (pág. 15, sección 27 Transporte B), se establecen permisos de uso del suelo predominantemente vehiculares como permitidos («SI») tanto en T5 como en T6.',
        ],
        tables: [
          {
            title: 'H4T1 · Tabla de Usos propuestos — Sección 27 Transporte B (pág. 37)',
            headers: ['Uso / Categoría', 'CIIU', 'Código', 'Actividad', 'T5', 'T6'],
            rows: [
              ['27 TRANSPORTE B', '4730', '27.01', 'Expendio de combustible incluido hidrógeno / Estación de Servicio', 'SI', 'SI'],
              ['27 TRANSPORTE B', '4730', '27.02', 'Estación de carga para vehículos eléctricos', 'SI', 'SI'],
              ['27 TRANSPORTE B', '5221', '27.03', 'Terminal de autobuses', 'SI', 'SI'],
              ['27 TRANSPORTE B', '5221', '27.04', 'Terminal de taxis', 'SI', 'SI'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h4-g1',
            code: 'H4G1_p37',
            label: 'Extracto de Tabla de Usos Propuestos — Sección 27 Transporte B (T5 y T6)',
            pageRef: 'pág. 37',
            description: 'Matriz normativa con códigos 27.01 a 27.04 habilitados como SI en T5 y T6.',
            media: [
              findingPlate('h4-p037', 'H4G1', 37, 'Tabla de Usos propuestos — Sección 27 Transporte B permitida en T5 y T6'),
            ],
          },
        ],
      },
      {
        id: 'h4-resultado',
        title: '02. ¿Qué resultado permite? — Caso A vs. Caso B y cálculo de 4.73% de Frente Activo',
        meta: 'H4T2_p38–40 · Simulación en San Pedro y parcela esquinera de 45 m, págs. 38–40',
        paragraphs: [
          'La tabla resuelve si el uso está permitido o no en el transecto, pero no designa cómo debe implantarse en el espacio para garantizar actividad peatonal segura y sin interrupciones. Si la normativa admite el uso sin exigir configuración compatible, la lógica operacional del automóvil determina la forma de la parcela y, por extensión, de la calle: cada entrada y salida vehicular interrumpe la circulación y seguridad peatonal (pág. 38).',
          'Comparación Caso A vs. Caso B en una misma parcela de San Pedro (pág. 39): ambos escenarios cumplen plenamente la reglamentación, pero en el Caso B la circulación es continua y peatonal, mientras en el Caso A (avalado por la normativa de usos) el frente queda interrumpido en color rojo y resulta hostil al peatón.',
          'Ejercicio cuantitativo en parcela esquinera (pág. 40): aplicando la fórmula Porcentaje de Frente Activo (%) = (Longitud de Fachada Activa / Longitud Total de Fachada) × 100 —donde no computan accesos vehiculares, muros ciegos aunque sean de vidrio, pasos de cebra ni rampas vehiculares— se obtiene apenas un 4.73% de Frente Activo, totalmente contradictorio con T5 y T6.',
        ],
        tables: [
          {
            title: 'H4T2 · Parámetros medidos en parcela esquinera y resultado de Frente Activo (pág. 40)',
            headers: ['Indicador medido en parcela esquinera', 'Valor registrado'],
            rows: [
              ['Metros de frente', '45 m'],
              ['Metros de frente construido', '42.28 m'],
              ['Metros destinados a entradas y salidas vehiculares', '32 m'],
              ['Número de interrupciones de la acera', '3'],
              ['Distancia entre acera y actividad', '4 m'],
              ['Porcentaje de Frente Activo resultante', '4.73%'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h4-g2',
            code: 'H4G2_p38–40',
            label: 'Simulación vehicular en T5/T6, contraste Caso A vs. Caso B y modelo 4.73% Frente Activo',
            pageRef: 'págs. 38–40',
            description: 'Incluye interrupciones rojas sobre la acera y geometría de estación de servicio en parcela esquinera.',
            media: [
              findingPlate('h4-p038', 'H4G2-A', 38, 'Simulación de flujo vehicular sobre acera en T5 y T6'),
              findingPlate('h4-p039', 'H4G2-B', 39, 'Planta Caso A vs. Caso B — Interrupciones en rojo de circulación peatonal'),
              findingPlate('h4-p040', 'H4G2-C', 40, 'Parcela esquinera de 45 m — Fórmula y modelo 4.73% de Frente Activo'),
            ],
          },
        ],
      },
      {
        id: 'h4-problema',
        title: '03. ¿Dónde aparece el problema? — Ruptura de secuencia acera–frontage–comercio',
        meta: 'H4T3_p41 · Configuración vehicular vs. configuración peatonal, pág. 41',
        paragraphs: [
          'La forma que impone el uso vehicular interrumpe el borde y disminuye el porcentaje de frente activo definido por edificación hasta hacerlo casi nulo; además aumenta la longitud de acera interrumpida y aleja la actividad del peatón, debilitando la continuidad espacial.',
        ],
        bullets: [
          {
            lead: 'Configuración vehicular',
            text: 'acera → acceso vehicular → explanada / circulación → edificio (introduce múltiples barreras físicas entre el peatón y la edificación).',
          },
          {
            lead: 'Configuración peatonal',
            text: 'acera → frontage → comercio (conexión directa y continua entre la acera, el frente edificado y la actividad comercial).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h4-g3',
            code: 'H4G3_p41',
            label: 'Planta y alzado comparativo: Configuración vehicular vs. Configuración peatonal',
            pageRef: 'pág. 41',
            description: 'Proyección alineada de interrupción vehicular de acera frente a fachada continua comercial.',
            media: [
              findingPlate('h4-p041', 'H4G3', 41, 'Secuencia espacial comparada — Configuración vehicular vs. Configuración peatonal'),
            ],
          },
        ],
      },
      {
        id: 'h4-contraste-fbc',
        title: '04. Contraste FBC — Mashpee Commons, Massachusetts, EE.UU. (Yu et al., 2024)',
        meta: 'H4T4_p42 · Evidencia teórica: Yu, C., Wang, X., Zheng, Z., & Lau, S. S. Y. (2024), Land 13(12), 2101, pág. 42',
        paragraphs: [
          'El uso vehicular tiene suficiente impacto sobre el espacio público como para predominar sobre el carácter peatonal si no se regula su implantación hacia una integración no disruptiva.',
          'Cita teórica — Yu, C. et al. (2024), revista Land: «los vehículos motorizados suelen ocasionar conflictos en la seguridad de los peatones, suponiendo restricciones para las personas que se desplazan a pie».',
          'Referente FBC: Mashpee Commons, Massachusetts, EE.UU., constituye un uso peatonal adecuado que prioriza a las personas mediante técnicas de Form-Based Code (Building Placement, alineación continua a acera y control de accesos).',
        ],
        graphicSlots: [
          {
            id: 'slot-h4-g4',
            code: 'H4G4_p42',
            label: 'Referente Mashpee Commons, Massachusetts, EE.UU. (Building Placement)',
            pageRef: 'pág. 42',
            description: 'Vista aérea oblicua de manzanas con alineación a acera y prioridad peatonal.',
            media: [
              findingPlate('h4-p042', 'H4G4', 42, 'Contraste FBC — Mashpee Commons, Massachusetts (Yu et al., 2024)'),
            ],
          },
        ],
      },
      {
        id: 'h4-conclusion',
        title: '05. Conclusión del hallazgo — Debilitamiento del carácter peatonal',
        meta: 'H4T5_p43 · Síntesis del hallazgo, pág. 43',
        paragraphs: [
          'Síntesis del hallazgo: Usos vehiculares en zonas Transecto 5 y 6 — DEBILITAMIENTO E INTERRUPCIÓN DEL CARÁCTER PEATONAL DEL TRANSECTO.',
          'Podemos ver que la mezcla de usos es compatible con la lógica de un transecto urbano intenso; sin embargo, lo que resulta problemático es permitir que determinados usos impongan una configuración parcelaria contraria al carácter espacial buscado.',
          'En ausencia de controles suficientemente precisos sobre emplazamiento, frontage y accesos, aquellas actividades orientadas al uso del automóvil pueden interrumpir la continuidad peatonal pensada de T5 y T6, aún cuando las edificaciones cumplan plenamente con el uso autorizado y la reglamentación propuesta.',
        ],
      },
    ],
  },

  '1.5': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 44–52',
    cardHighlights: [
      'Vialidad Art. 13–14, Fig. 4 y Tabla 1 (Tipos A.1, A.2, A.3, B y C)',
      'Espacios Públicos Art. 25, 26, 28 · Vialidad Art. 40 y 43 · C. 57 vs C. 59',
      'Contraste FBC: Portland, Oregon · Hanif Dahal, K. et al. (2026)',
    ],
    sections: [
      {
        id: 'h5-portada-alcance',
        title: 'Hallazgo 05 — Los Tipos de Calles propuestos no consideran las dimensiones reales del espacio disponible entre fachadas',
        meta: 'H5T0_p44 · Revista de Hallazgos · pág. 44 (Índice: pág. 45)',
        paragraphs: [
          'Título oficial del hallazgo: «Los Tipos de Calles propuestos no consideran las dimensiones reales del espacio disponible entre fachadas, dificultando su desarrollo e implementación.»',
        ],
      },
      {
        id: 'h5-evidencia-normativa',
        title: '01. Evidencia normativa — Vialidad Art. 13–14, 40, 43 y Espacios Públicos Art. 25–28',
        meta: 'H5T1_p45–48 · Regl. Vialidad (págs. 12–18, 32) y Regl. Espacios Públicos y Paisaje (págs. 19–20)',
        paragraphs: [
          'El Reglamento de Vialidad y Movilidad (Art. 13 y 14, Figura 4 y Tabla 1, págs. 12–18) clasifica las vías cantonales en tipos A (A.1, A.2, A.3), B y C. Las nuevas vías deben ajustarse a estas secciones, mientras que en vías existentes su ampliación depende del espacio físico disponible y de autorizaciones del MOPT en rutas nacionales. No obstante, las dimensiones propuestas no siempre coinciden con el ancho disponible entre fachadas ni entre el ancho total declarado y la suma de sus componentes.',
          'Además, el Reglamento de Espacios Públicos y Paisaje (Art. 25, 26 y 28, págs. 19–20) y el de Vialidad (Art. 40, pág. 32 y Art. 43) presentan vacíos operativos y ambigüedad técnica:',
        ],
        bullets: [
          {
            lead: 'Art. 25 y 26 — Franjas verdes y esquinas (pág. 19)',
            text: 'Exige franjas verdes con arborización para confort térmico y seguridad física entre calzada y acera; en esquinas se interrumpe la franja verde 2 m antes del arco de curvatura y la arborización 8 m antes (en ese tramo permite vegetación enana, setos, arbustos o mobiliario ≤ 60 cm).',
          },
          {
            lead: 'Art. 28 — Arborización de espacios públicos, parques y vías (págs. 19–20)',
            text: 'Paso libre mínimo de 1,80 m entre línea de propiedad y mobiliario/árbol; 8 m libres en esquinas; en vías > 12 m reservar siempre superficie para arbolado; alineación concentrada en un solo lado de la acera a 0,50 m del cordón de caño dejando libre al menos 1,80 m — lo cual en aceras estrechas compromete el espacio libre de circulación.',
          },
          {
            lead: 'Art. 40 (pág. 32) y Art. 43 — Materiales y esquinas',
            text: 'Art. 40 exige materiales sostenibles, superficies antideslizantes probadas en humedad máxima y reconstrucción ante grietas/pendientes fuera de la Ley N.º 7600, pero sin especificar indicadores, certificaciones ni criterios ambientales para definir qué es sostenible. Art. 43 promueve ampliar aceras en esquinas sin determinar dónde implementarlo.',
          },
        ],
        tables: [
          {
            title: 'H5T1 · Figura 4. Sección representativa de tipos de vía (Regl. Vialidad, pág. 45)',
            headers: ['Tipología vial', 'Ancho total declarado', 'Desglose dimensional leído en Figura 4'],
            rows: [
              ['TIPO A.1 — Vía urbana', '14,00 m', 'Acera 2,00 m + franja verde 0,80 m + cordón y caño 0,70 m + 2 carriles de 3,50 m + cordón y caño 0,70 m + franja verde 0,80 m + acera 2,00 m (suma: 14,00 m).'],
              ['TIPO A.2 — Vía urbana con ciclomovilidad', '14,00 m', 'Acera 2,00 m + franja verde 1,00 m + cordón y caño 0,70 m + 2 carriles de 3,10 m + cordón y caño 0,70 m + franja verde 1,00 m + ciclovía bidireccional 1,80 m + acera 2,00 m (suma: 15,40 m vs. 14,00 m declarado).'],
              ['TIPO A.3 — Vía urbana con parqueo paralelo', '14,00 m', 'Acera 2,00 m + franja verde 1,00 m + cordón y caño 1,00 m + parqueo paralelo 2,00 m + 2 carriles de 3,10 m + cordón y caño 0,70 m + franja verde 0,80 m + acera 2,00 m (suma: 15,70 m vs. 14,00 m declarado).'],
              ['TIPO B — Vía urbana', '11,00 m', 'Acera 1,60 m + franja verde 0,40 m + cordón y caño 0,40 m + 2 carriles de 3,10 m + cordón y caño 0,40 m + franja verde 0,40 m + acera 1,60 m (suma: 11,00 m).'],
              ['TIPO C — Vía urbana', '9,00 m', 'Sección transversal con ancho total de 9,00 m.'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h5-g1',
            code: 'H5G1_p45–47',
            label: 'Figura 4 (secciones Tipo A.1, A.2, A.3, B y C) y recuadros Art. 25, 26, 28 y 40',
            pageRef: 'págs. 45–47',
            description: 'Secciones viales acotadas del Reglamento de Vialidad y artículos citados.',
            media: [
              findingPlate('h5-p045', 'H5G1-A', 45, 'Figura 4 — Secciones transversales representativas Tipo A.1, A.2, A.3, B y C'),
              findingPlate('h5-p046', 'H5G1-B', 46, 'Reglamento de Espacios Públicos y Paisaje Art. 28 — Arborización de vías'),
              findingPlate('h5-p047', 'H5G1-C', 47, 'Art. 25 y 26 (Franjas verdes y esquinas) y Vialidad Art. 40 (Materiales)'),
            ],
          },
        ],
      },
      {
        id: 'h5-resultado',
        title: '02. ¿Qué resultado permite? — Comparación Calle 57 vs. Tipo A.2 y Calle 59 vs. Tipo B',
        meta: 'H5T2_p49 · Incompatibilidad de fachada a fachada, pág. 49',
        paragraphs: [
          'Si comparamos la Calle 57 actual con la propuesta de vía Tipo A.2 del Plan Regulador, las medidas no coinciden; lo mismo ocurre al comparar la Calle 59 actual con la vía Tipo B, evidenciando diferencias significativas entre el ancho disponible fachada a fachada y el ancho normativo requerido.',
        ],
        graphicSlots: [
          {
            id: 'slot-h5-g2',
            code: 'H5G2_p49',
            label: 'Secciones comparadas + ubicación y estado actual de Ejemplo Calle 57 y Ejemplo Calle 59',
            pageRef: 'pág. 49',
            description: 'Contraste geométrico entre derecho de vía existente y perfiles Tipo A.2 (14,00 m) y Tipo B (11,00 m).',
            media: [
              findingPlate('h5-p049', 'H5G2', 49, 'Comparación fachada a fachada — Estado actual de Calle 57 y Calle 59'),
            ],
          },
        ],
      },
      {
        id: 'h5-problema',
        title: '03. ¿Dónde aparece el problema? — Conflicto en C. 57 y contradicción en C. 59',
        meta: 'H5T3_p50 · Regl. Espacios Públicos y Paisaje (Art. 28, Cap. 4, pág. 19), pág. 50',
        paragraphs: [
          'Al incorporar las secciones propuestas en las dimensiones reales de las calles existentes, el espacio vehicular resulta insuficiente en ciertos tramos y en otros resulta imposible alojar componentes como el cordón de caño y la franja verde:',
        ],
        bullets: [
          {
            lead: 'Calle C. 57 (conflicto de distribución vial)',
            text: 'La incorporación de la ciclovía y las medidas propuestas reduce el espacio disponible para el cordón de caño, la circulación vehicular y la franja verde.',
          },
          {
            lead: 'Calle C. 59 (contradicción cartográfica y normativa)',
            text: 'El plan propone una vía Tipo B que no incorpora ciclovía en su sección transversal; sin embargo, en el mapa de ciclovías propuestas la Calle 59 (Tipo B) sí aparece asignada con ciclovía.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h5-g3',
            code: 'H5G3_p50',
            label: 'Diagramas con propuesta aplicada en Calle C. 57 y Calle C. 59',
            pageRef: 'pág. 50',
            description: 'Superposición en rojo de los componentes que desbordan o quedan comprimidos en la sección real.',
            media: [
              findingPlate('h5-p050', 'H5G3', 50, 'Propuesta vial aplicada — Conflictos en Calle C. 57 (A.2) y Calle C. 59 (B con ciclovía)'),
            ],
          },
        ],
      },
      {
        id: 'h5-contraste-fbc',
        title: '04. Contraste FBC — Portland, Oregon, EE.UU. (Hanif Dahal et al., 2026)',
        meta: 'H5T4_p51 · Evidencia teórica: Hanif Dahal, K. et al. (2026), Suryabinayak Municipality, Nepal, UTJLIAST, pág. 51',
        paragraphs: [
          'Los principios FBC establecen que las calles deben responder a las características físicas del entorno urbano, considerando el ancho disponible, la relación entre edificaciones y la distribución del espacio público, integrando aceras, calzadas, vegetación, franjas de mobiliario, cordones y ciclovías sin desconocer las condiciones reales existentes.',
          'Referencia teórica — Hanif Dahal, K. et al. (2026): el estudio sobre diseño y especificaciones viales en Suryabinayak (Nepal) identifica que las discrepancias entre estándares normativos y condiciones reales del terreno provocan deterioro prematuro, problemas de seguridad e ineficiencias funcionales, fundamentando los conceptos de incompatibilidad dimensional y resultados impredecibles.',
        ],
        graphicSlots: [
          {
            id: 'slot-h5-g4',
            code: 'H5G4_p51',
            label: 'Referente Portland, Oregon, EE.UU. — Integración de sección transversal a escala real',
            pageRef: 'pág. 51',
            description: 'Fotografía de calle con aceras amplias, arbolado continuo, mobiliario y transporte público.',
            media: [
              findingPlate('h5-p051', 'H5G4', 51, 'Contraste FBC — Portland, Oregon (Hanif Dahal et al., 2026)'),
            ],
          },
        ],
      },
      {
        id: 'h5-conclusion',
        title: '05. Conclusión del hallazgo — Brecha entre intención de diseño y viabilidad real',
        meta: 'H5T5_p52 · Síntesis del hallazgo, pág. 52',
        paragraphs: [
          'Existe una brecha entre la intención de diseño y la viabilidad real de ejecución en la red vial y los espacios públicos. Las tipologías propuestas (A, B y C) presentan incongruencias dimensionales y falta de especificaciones técnicas precisas, lo que impide que quepan en las dimensiones reales de fachada a fachada.',
          'Esta falta de parámetros obligatorios delega la ejecución en los propietarios, generando un espacio público discontinuo e impredecible. Para asegurar un resultado urbano uniforme, es necesario adoptar un enfoque basado en la forma (FBC) que regule la sección transversal completa según las dimensiones reales del entorno.',
        ],
      },
    ],
  },

  '1.6': {
    provenanceTag: '[DOCUMENTO · REVISTA DE HALLAZGOS]',
    sourceFile: PDF_HALLAZGOS,
    pageRef: 'págs. 53–60',
    cardHighlights: [
      'Plan GAM 2013–2030, Zonificación XVIII–XXVI, Vialidad Art. 6 y Fig. 12',
      'MOPT-DGIT (viaducto U. Latina 515×9 m y Cut & Cover 300 m) e INCOFER TRP',
      'Contraste FBC: Copenhague · Mekuria, Furth & Nixon (2012), LTS 32 mi vs. 30.86 km',
    ],
    sections: [
      {
        id: 'h6-portada-alcance',
        title: 'Hallazgo 06 — Incompatibilidad y desconexión entre los sistemas de movilidad actual y propuesto con la densificación planteada',
        meta: 'H6T0_p53 · Revista de Hallazgos · pág. 53 (Índice: pág. 54)',
        paragraphs: [
          'Título oficial del hallazgo: «Incompatibilidad y desconexión entre los sistemas de movilidad actual y propuesto con la densificación planteada.»',
        ],
      },
      {
        id: 'h6-evidencia-normativa',
        title: '01. Evidencia normativa y técnica — Plan GAM, Vialidad, MOPT-DGIT e INCOFER',
        meta: 'H6T1_p54–55 · Decreto 38145-MIVAH, Zonificación XVIII–XXVI, Vialidad Art. 6/Fig. 3/Fig. 12, MOPT Doc. 3.8.8 e INCOFER Doc. 1.1',
        paragraphs: [
          'Marco orientador de movilidad y DOT: El Reglamento de Zonificación (Disposiciones Generales XVIII–XXVI) alinea el Plan Regulador con el Plan GAM 2013–2030 (Decreto Ejecutivo N° 38145-MIVAH, La Gaceta N° 82 del 30 de abril de 2014, Dimensión 5.5 Movilidad y Conectividad), la Ciudad 3C y el enfoque DOT bajo la pirámide de movilidad para priorizar peatón, ciclista y transporte público.',
          'El Reglamento de Vialidad y Movilidad (Art. 6 objetivos 1, 2 y 5, pág. 10; Figura 3 Pirámide de Movilidad: Peatones → Ciclistas → Transporte Público → Logística y carga → Vehículos particulares; Capítulo 10 Figura 12 Mapa de propuestas de vialidad y movilidad, pág. 71) busca una relación directa entre sistema vial y transectos, un sistema integrado de desplazamientos y proyectos de redundancia vehicular, ciclista y peatonal.',
          'Infraestructura ferroviaria nacional omitida (pág. 55): El Estudio de Ingeniería MOPT-DGIT («Evaluación de intersecciones para considerar paso elevado para el ferrocarril», Doc. 3.8.8 Pasos a desnivel.pdf, págs. 5, 6 y Ficha Resumen 10 pág. 19) define soluciones estructurales concretas en Montes de Oca, y el Resumen Ejecutivo de INCOFER (Doc. 1.1, pág. 44) confirma el Proyecto TRP y la relocalización de servicios públicos (ICE y AyA) prevista entre el segundo semestre de 2026 y el primero de 2027.',
        ],
        tables: [
          {
            title: 'H6T1 · Infraestructura ferroviaria proyectada en Montes de Oca (MOPT-DGIT e INCOFER, pág. 55)',
            headers: ['Fuente / Documento', 'Ubicación / Ficha', 'Especificaciones y observaciones registradas'],
            rows: [
              [
                'MOPT-DGIT · Doc. 3.8.8 (págs. 5, 6)',
                'Universidad Latina, Montes de Oca (Ficha resumen 2 · Línea 1 · Nivel de servicio F)',
                'Viaducto ferroviario de 515 m de longitud y 9 m de ancho (altura citada en análisis: 5.5 m) sobre intersección con diversos movimientos vehiculares y cercanía de equipamientos.',
              ],
              [
                'MOPT-DGIT · Doc. 3.8.8 (Ficha resumen 10, pág. 19)',
                'Circunvalación San Pedro (Línea 1 · Nivel de servicio C)',
                'Solución en cajón subterráneo / Cut & Cover de 300 m de longitud aprovechando el ancho del derecho de vía existente del tren para paso a desnivel evitando conflictos en Circunvalación.',
              ],
              [
                'INCOFER · Doc. 1.1 Resumen Ejecutivo (pág. 44)',
                'Proyecto TRP · Montes de Oca (ICE y AyA)',
                'Bienes demaniales ferroviarios; convenio marco interinstitucional con Montes de Oca que incluye ciclovía; relocalización de servicios públicos prevista de II-2026 a I-2027.',
              ],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h6-g1',
            code: 'H6G1_p54–55',
            label: 'Disposiciones XVIII–XXVI, Plan GAM 2013, Pirámide (Fig. 3), Fig. 12 y fichas MOPT-DGIT / INCOFER',
            pageRef: 'págs. 54–55',
            description: 'Evidencia institucional, cartografía de propuesta vial y fichas técnicas ferroviarias.',
            media: [
              findingPlate('h6-p054', 'H6G1-A', 54, 'Plan GAM 2013–2030, Zonificación XVIII–XXVI, Vialidad Art. 6, Pirámide (Fig. 3) y Mapa Fig. 12'),
              findingPlate('h6-p055', 'H6G1-B', 55, 'Estudio MOPT-DGIT (Doc. 3.8.8) e INCOFER (Doc. 1.1 Resumen Ejecutivo)'),
            ],
          },
        ],
      },
      {
        id: 'h6-que-establece',
        title: '02. ¿Qué establece la norma? — Cuatro desconexiones estructurales',
        meta: 'H6T2_p56 · Ref: Hanif Dahal, K. et al. (2026), UTJLIAST, pág. 56',
        paragraphs: [
          'La propuesta plantea proyectos de movilidad de manera parcial: no garantizan integración entre medios de transporte, contemplan ciclovías en vías de alta velocidad sin infraestructura segregada, omiten las condiciones del tren elevado y promueven la densificación sobre corredores vehiculares sin priorizar accesibilidad peatonal ni transporte público.',
        ],
        bullets: [
          {
            lead: 'Planteamiento de proyectos por modo separado',
            text: 'Redes peatonales, ciclovías y zonificación aparecen en reglamentos e imágenes separadas, sin estándares de diseño para nodos de intercambio modal (bicicleta + autobús + tren).',
          },
          {
            lead: 'Ciclovías en calzadas de alta velocidad',
            text: 'Se mapean ciclocarriles pintados sobre la calzada en vías de alta intensidad vehicular como la Ruta Nacional 2 (San Pedro–Curridabat) y colectoras, transfiriendo el riesgo del tráfico al ciclista sin espacio segregado.',
          },
          {
            lead: 'Omisión de la infraestructura ferroviaria de escala nacional',
            text: 'La zonificación trata la vía férrea como elemento plano en superficie, omitiendo en frontage y retiros el viaducto elevado (9 m ancho × 5.5 m alto) y el cajón subterráneo de MOPT e INCOFER.',
          },
          {
            lead: 'Densificación sobre corredores vehiculares de paso rápido',
            text: 'Se concentra la mayor masa edificable (T6) de forma lineal a lo largo de la autopista de Circunvalación, en lugar de articular la densidad concéntricamente alrededor de paradas de transporte público masivo caminables.',
          },
        ],
      },
      {
        id: 'h6-resultado',
        title: '03. ¿Qué resultado permite? — Articulación DOT parcial y tres puntos críticos',
        meta: 'H6T3_p57 · Cartografía integrada de rutas de buses, tren, ciclovía y T6, pág. 57',
        paragraphs: [
          'Se evidencia una articulación parcial entre los sistemas DOT propuestos, ya que la conexión se limita a ciertos puntos específicos y carece de claridad en el resto de la red:',
        ],
        bullets: [
          {
            lead: '1. Discontinuidad en propuesta de ciclovía (Puntos 1)',
            text: 'No conecta de norte a sur, deja tramos inconexos como los de la «calle de la amargura» y no aclara la relación física entre línea del tren y ciclovía.',
          },
          {
            lead: '2. Inviabilidad operativa ferroviaria y espacio bajo viaducto (Puntos 2)',
            text: 'Resulta operativamente inviable que el trazado ferroviario realice ascensos y descensos continuos en tramos relativamente cortos, e ignora el potencial urbano de las áreas generadas bajo la infraestructura elevada para movilidad combinada.',
          },
          {
            lead: '3. Desarticulación peatonal este–oeste (Puntos 3)',
            text: 'No se resuelve cómo atravesar de este a oeste; la situación de movilidad peatonal y alternativa se mantiene y en varios puntos empeora.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h6-g2',
            code: 'H6G2_p57',
            label: 'Mapa de articulación parcial DOT: buses L1/L2, tren, rampas ferroviarias, ciclovía y T6',
            pageRef: 'pág. 57',
            description: 'Señala Puntos 1 (ciclovía), Puntos 2 (viaducto/rampa/andén UCR) y Puntos 3 (cortes peatonales).',
            media: [
              findingPlate('h6-p057', 'H6G2', 57, 'Articulación parcial DOT — Rutas buses, tren, ciclovía, T6 y puntos críticos 1, 2 y 3'),
            ],
          },
        ],
      },
      {
        id: 'h6-problema',
        title: '04. ¿Dónde aparece el problema? — Red vial sin capacidad y T6 sobre Circunvalación',
        meta: 'H6T4_p58 · Secciones críticas de ciclovía y traslape con autopista, pág. 58',
        paragraphs: [
          'El problema crítico ocurre en el traslape de ambas zonas: la norma asigna la máxima intensidad urbana (T6) directamente sobre el borde de la Circunvalación (zona gris). Al tratarse de un viaducto de tráfico rápido y segregado y no de un corredor urbano accesible, este cruce genera una contradicción insostenible, exponiendo alta densidad edificatoria a flujo vehicular pesado que actúa como barrera física y anula la escala humana y el transporte masivo del DOT.',
        ],
        bullets: [
          {
            lead: 'Secciones verdes (viabilidad condicionada)',
            text: 'Es posible la propuesta mediante la reducción de un parqueo para una vía de ciclovía (única excepción a la regla: BLV Dent).',
          },
          {
            lead: 'Secciones amarillas (sacrificio funcional)',
            text: 'Para que la propuesta funcione se prescinde de un carril vehicular, sacrificando la funcionalidad de la calle.',
          },
          {
            lead: 'Secciones rojas (sección crítica)',
            text: 'No queda ningún carril: para que la propuesta funcione se prescinde por completo de carriles vehiculares.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-h6-g3',
            code: 'H6G3_p58',
            label: 'Mapa de secciones críticas (verdes, amarillas, rojas) y traslape T6 sobre Circunvalación',
            pageRef: 'pág. 58',
            description: 'Cartografía con segmentos viales comprometidos y franja gris Circunvalación Norte–Centro–Sur.',
            media: [
              findingPlate('h6-p058', 'H6G3', 58, 'Secciones críticas de ciclovía (verdes, amarillas, rojas) y traslape T6 en Circunvalación'),
            ],
          },
        ],
      },
      {
        id: 'h6-contraste-fbc',
        title: '05. Contraste FBC — Copenhague, Dinamarca (Mekuria, Furth & Nixon, 2012)',
        meta: 'H6T5_p59 · Ref: Low-Stress Bicycling and Network Connectivity, Maaza Mekuria, Peter Furth & Hilary Nixon (2012), pág. 59',
        paragraphs: [
          'Al intervenir estratégicamente solo 32 millas clave para eliminar barreras en intersecciones y tramos estresantes, la conectividad efectiva de viajes en bicicleta se triplicó (aumentó en casi un 250%).',
          'Esto demuestra que pintar 30.86 km de ciclocarriles sobre vías de alta velocidad (como en el plan de Montes de Oca) no genera demanda real si no se garantiza una red funcional de bajo estrés (LTS — Level of Traffic Stress). Conceptos articulados: Multi-Modal Network, Pedestrian-Oriented Public Realm, Livable Streets, Transit-Oriented Development (DOT) y Low-Stress Bicycling Network.',
        ],
        graphicSlots: [
          {
            id: 'slot-h6-g4',
            code: 'H6G4_p59',
            label: 'Referente Copenhague, Dinamarca — Red ciclista de bajo estrés (LTS) e intermodalidad DOT',
            pageRef: 'pág. 59',
            description: 'Puente ciclo-peatonal conectado con transporte masivo y espacio público habitable.',
            media: [
              findingPlate('h6-p059', 'H6G4', 59, 'Contraste FBC — Copenhague, Dinamarca (Mekuria, Furth & Nixon, 2012)'),
            ],
          },
        ],
      },
      {
        id: 'h6-conclusion',
        title: '06. Conclusión del hallazgo — Circunvalación como barrera urbana e inviabilidad DOT',
        meta: 'H6T6_p60 · Síntesis del hallazgo, pág. 60',
        paragraphs: [
          'Síntesis del hallazgo: CIRCUNVALACIÓN COMO BARRERA URBANA Y LA INVIABILIDAD DE LAS INTERVENCIONES DOT.',
          'Aunque la propuesta municipal declara adoptar el Desarrollo Orientado al Transporte (DOT), su instrumentación plantea intervenciones desarticuladas. Por un lado, propone una red ciclista inviable debido a los anchos de vía actuales y a la fricción operativa en tramos pertenecientes a la red vial nacional. Por otro lado, contraviene la lógica del DOT al asignar la máxima intensidad urbana (T6) sobre la Autopista de Circunvalación: una vía cuyo carácter de viaducto de paso segregado impide la integración peatonal y la parada regular de transporte masivo.',
          'A diferencia de corredores como la Ruta 2, cuya tipología de carretera urbana permite una interacción directa con la trama de ciudad y los nodos de transporte, la Circunvalación actúa como una barrera física de tráfico pesado. En consecuencia, la norma contraviene las condiciones de escala humana e intermodalidad necesarias, arriesgando generar una alta densidad edificatoria volcada hacia un viaducto expreso en lugar de consolidar un desarrollo efectivamente conectado a la red de transporte público.',
        ],
      },
    ],
  },
};
