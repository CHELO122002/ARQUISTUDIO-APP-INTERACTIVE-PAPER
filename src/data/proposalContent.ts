import { GraphicPlate, NodeDocumentContent } from '../types/canvas';

const PDF_1 = 'ENTREGA (3)-1-43_compressed.pdf';
const PDF_2 = 'ENTREGA (3)-44-81_compressed.pdf';

function plate(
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
    src: `/assets/entrega3/p${String(pageNumber).padStart(3, '0')}.webp`,
    pageRef: `pág. ${pageNumber}`,
    sourceFile: pageNumber <= 43 ? PDF_1 : PDF_2,
    caption,
  };
}

export const PROPOSAL_DOCUMENT_CONTENT: Record<
  '2.1' | '2.2' | '2.3' | '2.4' | '2.5' | '2.6',
  NodeDocumentContent
> = {
  '2.1': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 1–43)]',
    sourceFile: PDF_1,
    pageRef: 'págs. 1–5',
    cardHighlights: [
      '6 hallazgos hacia 4 objetivos de articulación territorial',
      'Visión común: Una ciudad a escala humana',
      'Créditos académicos: UCR / EAQ · ARQUISTUDIO IX',
    ],
    sections: [
      {
        id: 'prop-portada-creditos',
        title: 'Portada e Índice de la Propuesta Urbano-Normativa',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 1–2',
        paragraphs: [
          'ESTRATEGIAS PARA UNA FORMA URBANA ARTICULADA — PROPUESTA URBANO-NORMATIVA BASADA EN CUATRO PROYECTOS ESTRATÉGICOS (ARQUISTUDIO Taller de diseño IX · Universidad de Costa Rica / Escuela de Arquitectura).',
        ],
        bullets: [
          {
            lead: 'Docentes',
            text: 'Mag. Esteban Camacho Mosheim, Mag. Ana Ulloa Dormond.',
          },
          {
            lead: 'Estudiantes',
            text: 'Abraham Bermúdez Valverde, Alejandro Calderón Ballestero, Fiorella Castro Delgado, Marcelo Chacón Gómez, Angelin González Vega, Valeria Rodríguez Carranza, Isaac Rojas Vásquez, Natalia Solano Cambronero, Heidy Ulloa Jiménez, Camila Vega Arrieta.',
          },
          {
            lead: 'Estructura en 6 bloques',
            text: '0.1 Justificación · 0.2 Diagnóstico y Metodología · 0.3 Propuesta Principal (Derechos de vía y frontages) · 0.4 Escala territorial (Proyectos Urbanos Estratégicos) · 0.5 Soporte técnico (Catálogo botánico y mobiliario urbano) · 0.6 Masa y Volumetría (Casos de estudio aplicados y modelos 3D).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-1-00',
            code: 'G2.1-00',
            label: 'Portada oficial e Índice general de la entrega',
            pageRef: 'págs. 1–2',
            description: 'Láminas de portada institucional e índice de seis bloques.',
            media: [
              plate('g2-1-p001', 'G2.1-00A', 1, 'Portada — Estrategias para una forma urbana articulada'),
              plate('g2-1-p002', 'G2.1-00B', 2, 'Índice general (0.1–0.6) y créditos académicos'),
            ],
          },
        ],
      },
      {
        id: 'prop-justificacion-hallazgos',
        title: '0.1 Justificación — De los hallazgos a las propuestas',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 4',
        paragraphs: [
          'El análisis previo evidenció que la regulación propuesta aborda de manera fragmentada la relación entre movilidad, calle, edificación y espacio público. A partir de estos hallazgos, se plantea una estrategia territorial que reorganiza las problemáticas identificadas en cuatro objetivos, orientados a anticipar y articular la forma urbana resultante.',
          '«Los hallazgos dejan de entenderse como problemas aislados y se convierten en criterios para la transformación del territorio.»',
        ],
        bullets: [
          {
            lead: '6 Hallazgos de partida',
            text: '1) Incentivos sin control del resultado espacial · 2) Transectos sin articulación integral · 3) Regulación parcial de fachadas · 4) Usos vehiculares sobre el frente urbano · 5) Secciones viales incompatibles · 6) Movilidad desconectada de la densificación.',
          },
          {
            lead: 'Articulación territorial — 4 Objetivos',
            text: '1) Centralidades conectadas · 2) Calles completas · 3) Bordes urbanos activos · 4) Gradientes de forma e intensidad.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-1-01',
            code: 'G2.1-01',
            label: 'Esquema de síntesis: 6 Hallazgos → Articulación territorial → 4 Objetivos',
            pageRef: 'pág. 4',
            description: 'Diagrama relacional que articula los 6 hallazgos normativos con los 4 objetivos estratégicos.',
            media: [
              plate('g2-1-p004', 'G2.1-01', 4, 'De los hallazgos a las propuestas — Articulación territorial'),
            ],
          },
        ],
      },
      {
        id: 'prop-justificacion-vision',
        title: 'Visión común: Una ciudad a escala humana',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 5',
        paragraphs: [
          'La visión prospectiva parte de una premisa: la ciudad debe diseñarse desde la escala de las personas. Inspirada en principios del urbanismo humano, propone un San Pedro más caminable, accesible y conectado, donde las calles trasciendan su función de movilidad para convertirse en espacios de encuentro, permanencia y vida cotidiana.',
          'Bajo esta perspectiva, cuatro objetivos orientan la transformación urbana, articulando movilidad, espacio público y entorno construido para generar una ciudad más habitable, inclusiva y vinculada con las necesidades de sus habitantes.',
        ],
        graphicSlots: [
          {
            id: 'slot-g2-1-02',
            code: 'G2.1-02',
            label: 'Diagrama conceptual: Una estructura urbana continua y conectada',
            pageRef: 'pág. 5',
            description: 'Lámina de visión común y estructura urbana continua a escala humana.',
            media: [
              plate('g2-1-p005', 'G2.1-02', 5, 'Visión común: Una ciudad a escala humana'),
            ],
          },
        ],
      },
    ],
  },

  '2.2': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 1–43)]',
    sourceFile: PDF_1,
    pageRef: 'págs. 6–11',
    cardHighlights: [
      '31 secciones transversales medidas en 6 rutas (P, R, T, K, Y, Q)',
      'Clasificación propuesta: derechos de vía 17 m, 14 m y 11 m',
      'Casos de estudio Build-To: Raleigh (UDO) y Los Angeles (Div. 3C.1)',
    ],
    sections: [
      {
        id: 'prop-diag-levantamiento',
        title: '0.2 Diagnóstico y Metodología — Levantamiento en sitio',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 7',
        paragraphs: [
          'Medición en sitio de secciones transversales (de fachada a fachada) en 31 ubicaciones distribuidas a lo largo de 6 rutas dentro del área de estudio en San Pedro de Montes de Oca.',
        ],
        tables: [
          {
            title: 'Cotas registradas por ruta de levantamiento (pág. 7)',
            headers: ['Ruta', 'Puntos', 'Anchos fachada a fachada registrados en plano'],
            rows: [
              ['Ruta (P)', '7 puntos', 'P1: 15.75 m · P2: 15.30 m · P3: 25.00 m · P4: 21.00 m · P5: 21.00 m · P6: 17.00 m · P7: 20.20 m'],
              ['Ruta (R)', '6 puntos', 'R1 (límite oeste) · R2: 20.40 m · R3: 18.80 m · R4: 14.00 m · R5: 13.90 m · R6: 13.90 m'],
              ['Ruta (T)', '3 puntos', 'T1–T3 levantados en sitio (cota visible en plano: T3 11.90 m)'],
              ['Ruta (K)', '4 puntos', 'K1: 14.10 m · K2: 10.50 m · K3: 10.20 m · K4: 12.72 m'],
              ['Ruta (Y)', '9 puntos', '11.23 m · 14.95 m · 14.13 m · 13.90 m · 14.72 m · 13.91 m · 11.83 m · 14.34 m'],
              ['Ruta (Q)', '2 puntos', 'Q1–Q2: 13.47 m'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-2-01',
            code: 'G2.2-01',
            label: 'Mapa de levantamiento de 31 puntos en 6 rutas (P, R, T, K, Y, Q)',
            pageRef: 'pág. 7',
            description: 'Planimetría con las 31 mediciones de derecho de vía fachada a fachada.',
            media: [
              plate('g2-2-p007', 'G2.2-01', 7, 'Levantamiento — 31 secciones en 6 rutas (P, R, T, K, Y, Q)'),
            ],
          },
        ],
      },
      {
        id: 'prop-diag-caracter',
        title: 'Lectura del carácter vial y carácter del sector',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 8–9',
        paragraphs: [
          'La lectura del carácter vial sintetiza el rayado colaborativo en 7 categorías funcionales junto a la línea del tren: Movilidad vehicular, Residencial / vehicular, Comercial / vehicular, Ejes principales, Universitaria peatonal, Comercial / peatonal y Residencial / peatonal.',
          '«La propuesta coordina la transformación de x calles con la regulación de sus frentes urbanos. Cada calle define las condiciones de movilidad y espacio público, mientras el frontage regula la transición entre la acera y la edificación.»',
        ],
        bullets: [
          {
            lead: 'Red de ciclovías y ejes (pág. 9)',
            text: 'Articulación mediante Ciclovía propuesta, Ciclovía existente, Ejes principales y Direcciones de circulación.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-2-02',
            code: 'G2.2-02',
            label: 'Mapas de lectura del carácter vial y carácter del sector con red ciclista',
            pageRef: 'págs. 8–9',
            description: 'Láminas cartográficas de caracterización vial y red propuesta/existente de ciclovías.',
            media: [
              plate('g2-2-p008', 'G2.2-02A', 8, 'Lectura del carácter vial — 7 categorías funcionales'),
              plate('g2-2-p009', 'G2.2-02B', 9, 'Carácter del sector y red de ciclovías'),
            ],
          },
        ],
      },
      {
        id: 'prop-diag-tipologias',
        title: 'Propuesta de Tipologías Viales — Plan Maestro (17 m, 14 m y 11 m)',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 10',
        paragraphs: [
          'Criterio de clasificación: «La diferenciación entre calles comerciales y residenciales permite adaptar los perfiles viales a las dinámicas y necesidades particulares de cada tramo, promoviendo una configuración urbana coherente con su contexto físico y funcional. La distribución territorial de estas tipologías se representa en el Plan Maestro de clasificación vial.»',
        ],
        bullets: [
          {
            lead: 'Derecho de vía 17.00 m',
            text: 'Calle comercial · Calle residencial.',
          },
          {
            lead: 'Derecho de vía 14.00 m',
            text: 'Calle comercial (A y B) · Calle residencial.',
          },
          {
            lead: 'Derecho de vía 11.00 m',
            text: 'Calle residencial.',
          },
          {
            lead: 'Simbología del Mapa General',
            text: 'Derecho de vía 17 m · Derecho de vía 14 m · Derecho de vía 11 m · Boulevard · Derecho de vía tren 6.7 m desde el centro de vía · Ejes de movilidad principales · Direcciones de la ciclovía · Ciclovía propuesta · Ciclovía existente · Parques y áreas recreacionales · Retiros de los ríos · Ríos y quebradas.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-2-03',
            code: 'G2.2-03',
            label: 'Mapa General — Propuesta articulada de movilidad y clasificación vial',
            pageRef: 'pág. 10',
            description: 'Plan Maestro de clasificación vial en 17 m, 14 m y 11 m con simbología completa.',
            media: [
              plate('g2-2-p010', 'G2.2-03', 10, 'Plan Maestro — Tipologías viales y propuesta articulada de movilidad'),
            ],
          },
        ],
      },
      {
        id: 'prop-diag-casos-retiros',
        title: 'Estudios de Caso para la aplicación de retiros (Build-To)',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 11',
        bullets: [
          {
            lead: 'A. Raleigh (UDO) Unified Development Ordinance — Sec. 1.5.6. Build-to (A. Defined)',
            text: '"1. The build-to is the area on the lot where a certain percentage of the front principal building facade must be located, measured as a minimum and maximum setback range from the edge of the proposed or existing right-of-way, whichever is greater." (Componentes en esquema: Lot Width (100%), Min % Build to, Setback, Build To).',
          },
          {
            lead: 'B. Los Angeles New Zoning Code — Div. 3C.1. Build-to (D. Measurement)',
            text: '"1. The build-to depth is measured perpendicular to the frontage lot line starting from the minimum building setback and continuing inward away from the frontage lot line." / "2. Where a lot includes an easement that abuts the frontage lot line and the easement is deeper than the minimum building setback, the applicant may choose to measure the required build-to depth from the interior edge of the easement rather than the lot line." (Componentes en esquema: Street, Easement, Build-to Zone, Build-to Depth, Min Setback).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-2-04',
            code: 'G2.2-04',
            label: 'Esquemas normativos de medición Build-To (Raleigh UDO y Los Angeles)',
            pageRef: 'pág. 11',
            description: 'Diagramas geométricos comparativos de Build-to Zone, Easement y Setback.',
            media: [
              plate('g2-2-p011', 'G2.2-04', 11, 'Estudios de caso de retiros — Raleigh (UDO) y Los Angeles'),
            ],
          },
        ],
      },
    ],
  },

  '2.3': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 1–43)]',
    sourceFile: PDF_1,
    pageRef: 'págs. 12–43',
    cardHighlights: [
      '6 perfiles viales: 17 m (Com/Res), 14 m (Com A/B, Res) y 11 m (Res)',
      'Política ampliada de frontages: Escaparate con alero y Zócalo / Fachada 40%',
      'Evidencia teórica: Jeff Speck (2012) y Gehl, Kaefer & Reigstad (2006)',
    ],
    sections: [
      {
        id: 'prop-vial-resumen-comparativo',
        title: '0.3 Propuesta Principal — Matriz comparativa de derechos de vía (17 m, 14 m y 11 m)',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 12–42',
        paragraphs: [
          'Comparación directa de distribución transversal y reparto modal entre la configuración propuesta y el estado actual registrado en el documento para cada una de las seis tipologías de calle.',
        ],
        tables: [
          {
            title: 'Reparto de franjas y porcentaje modal (Propuesta vs. Actual)',
            headers: ['Tipología', 'Sección transversal propuesta (m)', '% Propuesta (Veh. / Peat.)', '% Actual (Veh. / Peat.)'],
            rows: [
              [
                '17 m Comercial (pp. 13–17)',
                'Acera 2.1 | CC 0.5 | Parqueo 2.2 | Calzada 6.0 | CC 0.5 | FV 0.4 | Ciclovía 2.4 | Acera 2.9',
                'Vehicular 35.3% / Peatonal 24.7%',
                'Vehicular 52.94% / Peatonal 23.52%',
              ],
              [
                '17 m Residencial (pp. 18–22)',
                'Acera 1.6 | FM 0.6 | C.Vía 1.5 | CC 0.5 | Calzada 3.0 | Jardín 1.9 | Calzada 3.0 | Parqueo 2.2 | CC 0.5 | FM 0.60 | Acera 1.60',
                'Vehicular 48.24% / Peatonal 18.82%',
                'Vehicular 52.94% / Peatonal 23.52%',
              ],
              [
                '14 m Comercial A (pp. 23–27)',
                'Acera 1.80 | Ciclovía 2.40 (borde 0.90) | FM 0.60 | CC 0.50 | Calzada 6.0 | CC 0.50 | FM 0.40 | Acera 1.80',
                'Vehicular 42.85% / Peatonal 25.72%',
                'Vehicular 44.05% / Peatonal 22.67%',
              ],
              [
                '14 m Comercial B (pp. 28–32)',
                'Acera 2.0 | CC 0.5 | Parqueo 2.2 | Calzada 6.0 | CC 0.50 | FM 0.80 | Acera 2.0',
                'Vehicular 42.85% / Peatonal 28.58%',
                'Vehicular 64.90% / Peatonal 28.42%',
              ],
              [
                '14 m Residencial (pp. 33–37)',
                'Acera 1.6 | FM 0.80 | CC 0.5 | Calzada 6.0 | Parqueo 2.2 | CC 0.5 | FM 0.80 | Acera 1.6',
                'Vehicular 58.58% / Peatonal 22.86%',
                'Vehicular 64.90% / Peatonal 28.42%',
              ],
              [
                '11 m Residencial (pp. 38–42)',
                'Acera 2.0 | CC 0.5 | Calzada 6.0 | CC 0.5 | Acera 2.0',
                'Vehicular 54.54% / Peatonal 29.1%',
                'Vehicular 55% / Peatonal 22%',
              ],
            ],
          },
        ],
      },
      {
        id: 'prop-vial-17m-comercial',
        title: '1. Derecho de vía 17 m Comercial y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 13–17',
        paragraphs: [
          '«Optimización del derecho de vía de 17 m comercial mediante ampliación de aceras, arborización, ciclovía protegida e integración de mobiliario urbano.»',
        ],
        bullets: [
          {
            lead: 'Distribución transversal y porcentajes (pág. 13)',
            text: '12.35% Acera (2.1 m) | 2.94% CC (0.5 m) | 12.94% Parqueo (2.2 m) | 35.30% Calzada (6.0 m) | 2.94% CC (0.5 m) | 2.35% FV (0.4 m) | 14.12% Ciclovía (2.4 m) | 4.71% Franja Mobiliario | 12.35% Acera (2.9 m). Farol de 6.00 m.',
          },
          {
            lead: 'Componentes isométricos (pág. 14)',
            text: 'Orejas · Luminarias · Mobiliario · Ciclovía bidireccional de 2.4 m, elevada al nivel de acera y separada por franja verde discontinua.',
          },
          {
            lead: 'Frontage — Escaparate con alero tipo voladizo (págs. 15–16)',
            text: 'Acera de concreto barrido con sisas cada 60 cm (acera lado ciclovía en planta acotada en 2.8 m / 2.1 + 0.8); retiro frontal de 3,00 m con adoquín holandés gris (0,10 × 0,20 m, espesor 6 cm) y franja de transición (F.T.) con losetas de concreto gris (0,30 × 0,60 m). Sillas y mesas comerciales permitidas en franja de 1.5 m desde la línea de construcción. Alero en voladizo de 1.2 m; base de muro de 50 cm sin transparencia desde n.p.t. del retiro; cristal de 2.4 m; altura máx. 2.6 m desde n.p.t.; sin divisiones laterales/medianeras y rotulación adosada a pared.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 17)',
            text: 'Building Form Standards · Active Ground Floor · Predictable Physical Outcomes · Pedestrian-Oriented Public Realm · Public Realm Standarts/ Steet Standarts.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-01',
            code: 'G2.3-01',
            label: 'Sección 17 m Comercial: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 13–17',
            description: '5 láminas completas: sección transversal, isométrico, planta/alzado de escaparate, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p013', 'G2.3-01A', 13, '17 m Comercial — Sección transversal, planta y reparto modal'),
              plate('g2-3-p014', 'G2.3-01B', 14, '17 m Comercial — Vista isométrica y componentes'),
              plate('g2-3-p015', 'G2.3-01C', 15, '17 m Comercial — Planta y alzado de Frontage (Escaparate)'),
              plate('g2-3-p016', 'G2.3-01D', 16, '17 m Comercial — Ficha técnica Escaparate con alero tipo voladizo'),
              plate('g2-3-p017', 'G2.3-01E', 17, '17 m Comercial — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-17m-residencial',
        title: '2. Derecho de vía 17 m Residencial y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 18–22',
        paragraphs: [
          '«Diseño residencial de 17 m que integra alcorques transitables, jardines de lluvia como divisores entre carriles, reductores de velocidad, conservación de antejardines y estacionamientos regulados.»',
        ],
        bullets: [
          {
            lead: 'Sección transversal y luminaria (pág. 18)',
            text: 'Acera 1.6 m | FM 0.6 m | C.Vía 1.5 m | CC 0.5 m | Calzada 3.0 m | Jardín 1.9 m | Calzada 3.0 m | Parqueo 2.2 m | CC 0.5 m | FM 0.60 m | Acera 1.60 m. Farol de 6.0 m.',
          },
          {
            lead: 'Componentes isométricos (pág. 19)',
            text: 'Alcorques ecológicos A50 · Antejardines (referencia Los Yoses / San Pedro) · Estacionamientos regulados municipales · Jardines de lluvia para drenaje sostenible y separador de carriles con límite de velocidad recomendado de 30 a 40 km/h.',
          },
          {
            lead: 'Frontage Residencial (págs. 20–21)',
            text: 'Acera y accesos en concreto barrido con sisas cada 60 cm; retiro de 2 m, 100% permeable en césped o piedra cuarta/gravilla. Opciones de borde: Zócalo y verjas (muro de 0.5 m + verjas máx. 5 cm de grosor, mín. 10 cm entre barrotes, altura total máx. 2 m) o Fachada a línea de construcción (40% transparencia mínima, verjas opcionales de 5 cm / 10 cm). Especies vegetales: Lantana camara, Stachytarpheta frantzii y Stachytarpheta mutabilis. Prohibición de divisiones laterales y alambre de navaja.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 22)',
            text: 'Build-to Line / Build-to Zone · Pedestrian Scale · Pedestrian-Oriented Public Realm · Public Realm Standarts/ Steet Standarts.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-02',
            code: 'G2.3-02',
            label: 'Sección 17 m Residencial: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 18–22',
            description: '5 láminas completas: sección transversal, isométrico, planta/alzado residencial, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p018', 'G2.3-02A', 18, '17 m Residencial — Sección transversal, planta y reparto modal'),
              plate('g2-3-p019', 'G2.3-02B', 19, '17 m Residencial — Vista isométrica y jardines de lluvia'),
              plate('g2-3-p020', 'G2.3-02C', 20, '17 m Residencial — Planta y alzado de Frontage'),
              plate('g2-3-p021', 'G2.3-02D', 21, '17 m Residencial — Ficha técnica Zócalo y verjas / Fachada 40%'),
              plate('g2-3-p022', 'G2.3-02E', 22, '17 m Residencial — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-14m-comercial-a',
        title: '3. Derecho de vía 14 m Comercial A y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 23–27',
        paragraphs: [
          '«Diseño comercial de 14 m que integra frente comercial vias arborizadas caminables, Ciclovías (red propuesta o red existente) y que en general tienen un perfil de via de alto transito peatonal,ciclistico, y vehicular.»',
        ],
        bullets: [
          {
            lead: 'Sección transversal (pág. 23)',
            text: 'Acera 1.80 m | Ciclovía 2.40 m (borde 0.90 m) | FM 0.60 m | CC 0.50 m | Calzada 6.0 m | CC 0.50 m | FM 0.40 m | Acera 1.80 m.',
          },
          {
            lead: 'Componentes isométricos (pág. 24)',
            text: 'Frontage (pág. 24 menciona proyección de 0,75 m; ficha técnica pág. 26 especifica voladizo de 1.2 m) · Arborización (Av. 8 al norte de plaza Roosevelt) · Extensión de ciclovía.',
          },
          {
            lead: 'Frontage 14A comercial (págs. 25–26)',
            text: 'Retiro frontal de 3,00 m y acera de 1.8 m; especificaciones constructivas y de transparencia iguales al tipo Escaparate con alero en voladizo.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 27)',
            text: 'Building Form Standards · Predictable Physical Outcomes · Build-to Line / Build-to Zone · Active Ground Floor.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-03',
            code: 'G2.3-03',
            label: 'Sección 14 m Comercial A: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 23–27',
            description: '5 láminas completas: sección transversal 14A, isométrico, planta frontage, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p023', 'G2.3-03A', 23, '14 m Comercial A — Sección transversal, planta y reparto modal'),
              plate('g2-3-p024', 'G2.3-03B', 24, '14 m Comercial A — Vista isométrica y extensión de ciclovía'),
              plate('g2-3-p025', 'G2.3-03C', 25, '14 m Comercial A — Planta y alzado de Frontage 14A'),
              plate('g2-3-p026', 'G2.3-03D', 26, '14 m Comercial A — Ficha técnica Escaparate 14A'),
              plate('g2-3-p027', 'G2.3-03E', 27, '14 m Comercial A — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-14m-comercial-b',
        title: '4. Derecho de vía 14 m Comercial B y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 28–32',
        bullets: [
          {
            lead: 'Sección transversal y anotación (pág. 28)',
            text: 'Acera 2.0 m | CC 0.5 m | Parqueo 2.2 m | Calzada 6.0 m | CC 0.50 m | FM 0.80 m | Acera 2.0 m. Luminarias de 6.0 m. Nota literal en lámina: "(Anotaciones de exposición)".',
          },
          {
            lead: 'Componentes isométricos (pág. 29)',
            text: 'Orejas cada 2 espacios de estacionamiento · Tratamiento de sombra, permeabilidad, mobiliario y barrera · Secuencia rítmica de mobiliario: árbol - banca - luz - banca - árbol.',
          },
          {
            lead: 'Frontage 14B comercial (págs. 30–31)',
            text: 'En planta acera acotada en 1.9 m / 2.8 m, retiro frontal de 3,00 m y ficha Escaparate con alero de 1.2 m.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 32)',
            text: 'Pedestrian Scale · Active Ground Floor · Predictable Physical Outcomes · Build-to Line / Build-to Zone.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-04',
            code: 'G2.3-04',
            label: 'Sección 14 m Comercial B: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 28–32',
            description: '5 láminas completas: sección transversal 14B, isométrico, planta frontage, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p028', 'G2.3-04A', 28, '14 m Comercial B — Sección transversal, planta y reparto modal'),
              plate('g2-3-p029', 'G2.3-04B', 29, '14 m Comercial B — Vista isométrica y secuencia de mobiliario'),
              plate('g2-3-p030', 'G2.3-04C', 30, '14 m Comercial B — Planta y alzado de Frontage 14B'),
              plate('g2-3-p031', 'G2.3-04D', 31, '14 m Comercial B — Ficha técnica Escaparate 14B'),
              plate('g2-3-p032', 'G2.3-04E', 32, '14 m Comercial B — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-14m-residencial',
        title: '5. Derecho de vía 14 m Residencial y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 33–37',
        bullets: [
          {
            lead: 'Sección transversal y anotación (pág. 33)',
            text: 'Acera 1.6 m | FM 0.80 m | CC 0.5 m | Calzada 6.0 m | Parqueo 2.2 m | CC 0.5 m | FM 0.80 m | Acera 1.6 m. Faroles de 6.0 m. Nota literal en lámina: "(Anotaciones de exposición)".',
          },
          {
            lead: 'Componentes isométricos (pág. 34)',
            text: 'Ingresos vehiculares máx. 3 m por lote · Parqueo bajo sombra · Estacionamiento como barrera peatonal · Mobiliario con ritmo definido.',
          },
          {
            lead: 'Frontage 14 m Residencial (págs. 35–36)',
            text: 'Retiro frontal de 2 m y acera conjunta de 2.4 m en planta; ficha residencial de Zócalo y verjas o Fachada a línea de construcción con 40% de transparencia mínima, mismas especies vegetales y prohibición de divisiones laterales y alambre de navaja.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 37)',
            text: 'Build-to Line / Build-to Zone · Predictable Physical Outcomes · Pedestrian Scale · Withdrawal-line · Public Realm Standarts/ Steet Standarts.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-05',
            code: 'G2.3-05',
            label: 'Sección 14 m Residencial: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 33–37',
            description: '5 láminas completas: sección transversal 14 m Res, isométrico, planta frontage, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p033', 'G2.3-05A', 33, '14 m Residencial — Sección transversal, planta y reparto modal'),
              plate('g2-3-p034', 'G2.3-05B', 34, '14 m Residencial — Vista isométrica e ingresos vehiculares'),
              plate('g2-3-p035', 'G2.3-05C', 35, '14 m Residencial — Planta y alzado de Frontage'),
              plate('g2-3-p036', 'G2.3-05D', 36, '14 m Residencial — Ficha técnica Frontage residencial'),
              plate('g2-3-p037', 'G2.3-05E', 37, '14 m Residencial — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-11m-residencial',
        title: '6. Derecho de vía 11 m Residencial y Política de Frontages',
        meta: 'ENTREGA 3 (pp. 1–43) · págs. 38–42',
        bullets: [
          {
            lead: 'Sección transversal y nota botánica (pág. 38)',
            text: 'Acera 2.0 m | CC 0.5 m | Calzada 6.0 m | CC 0.5 m | Acera 2.0 m. Nota literal: "Con especies de árboles plantadas en 40cm".',
          },
          {
            lead: 'Componentes isométricos (pág. 39)',
            text: 'Ingresos vehiculares máx. 3 m por lote · Mobiliario con ritmo definido.',
          },
          {
            lead: 'Frontage 11 m Residencial (págs. 40–41)',
            text: 'La planta gráfica acota retiro de 1 m y acera de 2 m, mientras que la ficha de especificaciones en pág. 41 indica "Profundidad total: 2m"; se mantienen ambos registros documentales literalmente.',
          },
          {
            lead: 'Principios FBC del imaginario (pág. 42)',
            text: 'Predictable Physical Outcomes · Pedestrian Scale · Build-to Line / Build-to Zone · Public Realm Standarts/ Steet Standarts.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-06',
            code: 'G2.3-06',
            label: 'Sección 11 m Residencial: perfil transversal, isométrico, frontage e imaginario',
            pageRef: 'págs. 38–42',
            description: '5 láminas completas: sección transversal 11 m Res, isométrico, planta frontage, ficha normativa e imaginario.',
            media: [
              plate('g2-3-p038', 'G2.3-06A', 38, '11 m Residencial — Sección transversal, planta y reparto modal'),
              plate('g2-3-p039', 'G2.3-06B', 39, '11 m Residencial — Vista isométrica e ingresos máx. 3 m'),
              plate('g2-3-p040', 'G2.3-06C', 40, '11 m Residencial — Planta y alzado de Frontage'),
              plate('g2-3-p041', 'G2.3-06D', 41, '11 m Residencial — Ficha técnica Frontage residencial'),
              plate('g2-3-p042', 'G2.3-06E', 42, '11 m Residencial — Imaginario urbano y principios FBC'),
            ],
          },
        ],
      },
      {
        id: 'prop-vial-evidencia',
        title: 'Evidencia Teórica de Respaldo — Dietas viales y bordes activos',
        meta: 'ENTREGA 3 (pp. 1–43) · pág. 43',
        bullets: [
          {
            lead: 'Jeff Speck (2012), Walkable City (págs. 154–155)',
            text: 'Caso Edgewater Drive en Orlando (reducción de carriles / dieta vial): -34% en accidentes de tránsito y -68% en personas heridas.',
          },
          {
            lead: 'Jan Gehl, Lotte Kaefer y Solvejg Reigstad (2006), Close Encounters with Buildings (pág. 38)',
            text: 'Comparación entre fachadas activas y fachadas ciegas: 25% frente a 1% de actividades de estancia (7 veces mayor / +700% de actividad peatonal), y 75% frente a 21% de giros de cabeza hacia la fachada.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-3-07',
            code: 'G2.3-07',
            label: 'Lámina de evidencia teórica: Speck (2012) y Gehl, Kaefer y Reigstad (2006)',
            pageRef: 'pág. 43',
            description: 'Síntesis gráfica de dieta vial en Edgewater Drive y comparación de fachadas activas vs. ciegas.',
            media: [
              plate('g2-3-p043', 'G2.3-07', 43, 'Evidencia teórica — Dietas viales y bordes activos'),
            ],
          },
        ],
      },
    ],
  },

  '2.4': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 44–81)]',
    sourceFile: PDF_2,
    pageRef: 'págs. 44–55',
    cardHighlights: [
      '4 objetivos estratégicos en escala territorial',
      'Sistema Articulado P.U.E. con 5 proyectos (P01–P05)',
      'Conexión con red de ciclovías, ríos y eje ferroviario',
    ],
    sections: [
      {
        id: 'prop-pue-objetivos',
        title: '0.4 Escala Territorial — Objetivos Estratégicos P.U.E.',
        meta: 'ENTREGA 3 (pp. 44–81) · pág. 45',
        bullets: [
          {
            lead: '01. CONEXIONES SEGURAS, DIRECTAS Y MULTIMODALES',
            text: 'Articulación segura entre bordes urbanos, ejes principales y modos de desplazamiento activo.',
          },
          {
            lead: '02. CALLES Y ESPACIOS PARA LAS PERSONAS',
            text: 'Priorización de la experiencia peatonal, estancia y confort espacial en el ámbito público.',
          },
          {
            lead: '03. ENTORNOS DIVERSOS PARA LA VIDA COTIDIANA',
            text: 'Soporte espacial para actividades mixtas, encuentro social y vitalidad diaria.',
          },
          {
            lead: '04. FORMA URBANA VINCULADA AL CONTEXTO',
            text: 'Integración de la arquitectura y la morfología urbana con las condiciones del sitio y los sistemas naturales.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-00',
            code: 'G2.4-00',
            label: 'Síntesis de los 4 Objetivos Estratégicos en escala territorial',
            pageRef: 'pág. 45',
            description: 'Lámina marco de los cuatro objetivos P.U.E. en escala territorial.',
            media: [
              plate('g2-4-p045', 'G2.4-00', 45, 'Objetivos Estratégicos — Escala Territorial (01–04)'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-sistema',
        title: 'Sistema Articulado — Proyectos Urbanos Estratégicos (P.U.E.)',
        meta: 'ENTREGA 3 (pp. 44–81) · pág. 46',
        paragraphs: [
          'El mapa maestro articula cinco ámbitos de intervención territorial integrando las redes de movilidad activa, los sistemas hídricos y el corredor ferroviario.',
        ],
        bullets: [
          {
            lead: 'Simbología del Sistema Articulado',
            text: 'Linea de tren · Sistemas naturales · Zonas verdes y lotes disponibles · Ejes principales: Circunvalación y Ruta 2 · Cuencas y rios · Ruta ciclovía.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-01',
            code: 'G2.4-01',
            label: 'Plan Maestro del Sistema Articulado P.U.E. (P01–P05)',
            pageRef: 'pág. 46',
            description: 'Mapa general territorial con los cinco Proyectos Urbanos Estratégicos y su simbología.',
            media: [
              plate('g2-4-p046', 'G2.4-01', 46, 'Plan Maestro — Sistema Articulado de Proyectos Urbanos Estratégicos'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-p01',
        title: 'P01. Conexiones Urbanas Seguras',
        meta: 'ENTREGA 3 (pp. 44–81) · pág. 47',
        paragraphs: [
          'Lema del proyecto: «Conectar , hacer accesible, articular».',
        ],
        bullets: [
          {
            lead: 'Ámbitos de intervención (1–4)',
            text: '1 Conexión Dent · 2 Conexión Hispanidad · 3 Conexión Kennedy · 4 Paso Bajo Derecho.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-02',
            code: 'G2.4-02',
            label: 'Planimetría P01: Conexiones Urbanas Seguras',
            pageRef: 'pág. 47',
            description: 'Mapa de intervención de las cuatro conexiones seguras de P01.',
            media: [
              plate('g2-4-p047', 'G2.4-02', 47, 'P01. Conexiones Urbanas Seguras (Dent, Hispanidad, Kennedy, Paso Bajo Derecho)'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-p02',
        title: 'P02. Extensión Peatonal Parque Kennedy',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 48–49',
        paragraphs: [
          'Lema del proyecto: «Recuperar, conectar y activar».',
        ],
        bullets: [
          {
            lead: 'Componentes de intervención (1–2)',
            text: '1 Tratamiento parque Kennedy · 2 Paseo comercial Kennedy.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-03',
            code: 'G2.4-03',
            label: 'Planimetría e Imagen Prospectiva P02: Parque y Paseo Kennedy',
            pageRef: 'págs. 48–49',
            description: 'Plano de intervención (pág. 48) e imagen prospectiva de P02 (pág. 49).',
            media: [
              plate('g2-4-p048', 'G2.4-03A', 48, 'P02. Planimetría — Extensión Peatonal Parque Kennedy'),
              plate('g2-4-p049', 'G2.4-03B', 49, 'P02. Imagen prospectiva — Paseo comercial y Parque Kennedy'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-p03',
        title: 'P03. Parque Conector Máximo Fernández',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 50–51',
        paragraphs: [
          'Lema del proyecto: «Recuperar, conectar y activar». Vinculado al Parque Roosevelt y estructurado en cinco componentes con resultado esperado orientado a articular el espacio público del sector.',
        ],
        bullets: [
          {
            lead: '5 Componentes del proyecto (pág. 50)',
            text: 'Conectividad peatonal y ciclista · Áreas de estancia y encuentro · Seguridad y accesibilidad · Infraestructura verde · Recreación y actividad física.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-04',
            code: 'G2.4-04',
            label: 'Planimetría e Imagen Prospectiva P03: Parque Conector Máximo Fernández',
            pageRef: 'págs. 50–51',
            description: 'Plano de intervención (pág. 50) e imagen prospectiva de P03 (pág. 51).',
            media: [
              plate('g2-4-p050', 'G2.4-04A', 50, 'P03. Planimetría — Parque Conector Máximo Fernández'),
              plate('g2-4-p051', 'G2.4-04B', 51, 'P03. Imagen prospectiva — Parque Conector Máximo Fernández'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-p04',
        title: 'P04. Conector Verde Sur y Parque Lineal Dent',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 52–53',
        paragraphs: [
          'Lema del proyecto: «Recuperar, conectar y activar».',
        ],
        bullets: [
          {
            lead: 'Ejes ecológicos y de conexión',
            text: 'Parque Lineal Dent (quebrada Los Negritos y futura conexión UCR) · Corredor Río Ocloro.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-05',
            code: 'G2.4-05',
            label: 'Planimetría e Imagen Prospectiva P04: Parque Lineal Dent y Río Ocloro',
            pageRef: 'págs. 52–53',
            description: 'Plano de intervención (pág. 52) e imagen prospectiva de P04 (pág. 53).',
            media: [
              plate('g2-4-p052', 'G2.4-05A', 52, 'P04. Planimetría — Conector Verde Sur y Parque Lineal Dent'),
              plate('g2-4-p053', 'G2.4-05B', 53, 'P04. Imagen prospectiva — Parque Lineal Dent / Corredor Verde'),
            ],
          },
        ],
      },
      {
        id: 'prop-pue-p05',
        title: 'P05. Eje Ferroviario Integrado',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 54–55',
        paragraphs: [
          'Lema del proyecto: «Elevar · Conectar · Integrar · Activar».',
        ],
        bullets: [
          {
            lead: 'Componentes del proyecto (1–2)',
            text: '1 Estación UCR y U Latina · 2 Parque Lineal Ferroviario (activación de espacios bajo viaducto).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-4-06',
            code: 'G2.4-06',
            label: 'Planimetría e Imagen Prospectiva P05: Eje Ferroviario Integrado',
            pageRef: 'págs. 54–55',
            description: 'Plano de intervención (pág. 54) e imagen prospectiva bajo viaducto de P05 (pág. 55).',
            media: [
              plate('g2-4-p054', 'G2.4-06A', 54, 'P05. Planimetría — Eje Ferroviario Integrado'),
              plate('g2-4-p055', 'G2.4-06B', 55, 'P05. Imagen prospectiva — Estación y Parque Lineal Ferroviario'),
            ],
          },
        ],
      },
    ],
  },

  '2.5': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 44–81)]',
    sourceFile: PDF_2,
    pageRef: 'págs. 56–73',
    cardHighlights: [
      'Catálogo botánico: 16 especies (11 acera/borde + 5 gran porte parques)',
      'Luminarias Sylvania Costa Rica: 5 criterios y 4 modelos técnicos',
      'Bancas de madera plástica 100% reciclada (modelos A, B y C)',
    ],
    sections: [
      {
        id: 'prop-soporte-criterios',
        title: '0.5 Soporte Técnico — Selección de Árboles y Sección Tipo',
        meta: 'ENTREGA 3 (pp. 44–81) · pág. 57',
        bullets: [
          {
            lead: '6 Criterios de selección',
            text: '01 Porte compatible · 02 Raíz que no levanta · 03 Nativas y adaptadas (Ley de Arbolado Urbano N.° 10939) · 04 Bajo mantenimiento · 05 Sombra y confort · 06 Fauna urbana.',
          },
          {
            lead: '3 Franjas de sección tipo',
            text: '1 Franja de circulación (≥ 1,20 m, Ley 7600) · 2 Franja verde y de mobiliario · 3 Calzada (sin invadir gálibo vehicular).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-5-01',
            code: 'G2.5-01',
            label: 'Sección tipo de acera con arbolado, luminaria y cableado',
            pageRef: 'pág. 57',
            description: 'Esquema de franjas mínimas Ley 7600, alcorque, copa y gálibo vehicular.',
            media: [
              plate('g2-5-p057', 'G2.5-01', 57, 'Selección de árboles — 6 criterios y sección tipo de acera'),
            ],
          },
        ],
      },
      {
        id: 'prop-soporte-tabla-botanica',
        title: 'Tabla Maestra de 16 Especies Botánicas',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 58–60',
        tables: [
          {
            title: 'Catálogo de especies seleccionadas (págs. 58–59)',
            headers: ['Código y Nombre Común', 'Nombre Científico', 'Altura', 'Categoría / Emplazamiento'],
            rows: [
              ['01 Tucuico', 'Ardisia revoluta', '3–6 m', 'Porte pequeño'],
              ['02 Güitite', 'Acnistus arborescens', '4–6 m', 'Porte pequeño'],
              ['03 Jorco', 'Garcinia intermedia', '5–8 m', 'Porte pequeño'],
              ['04 Cirrí colorado', 'Mauria heterophylla', '8–15 m', 'Porte medio'],
              ['05 Sotacaballo', 'Zygia longifolia', '6–12 m', 'Porte medio'],
              ['06 Almendro de río', 'Andira inermis', '8–15 m', 'Porte medio'],
              ['07 Aguacatillo', 'Persea caerulea', '8–15 m', 'Porte medio'],
              ['08 Acerola', 'Malpighia glabra', '2–4 m', 'Arbusto / vegetación pequeña'],
              ['09 Rabo de gato rosa', 'Stachytarpheta mutabilis', '1–2 m', 'Arbusto / vegetación pequeña'],
              ['10 Rabo de gato morada', 'Stachytarpheta frantzii', '1–2 m', 'Arbusto / vegetación pequeña'],
              ['11 Lantana', 'Lantana camara', '0,5–1,5 m', 'Arbusto / vegetación pequeña'],
              ['12 Lorito', 'Cojoba arborea', '15–25 m', 'Gran porte (reservada para parques)'],
              ['13 Carao', 'Cassia grandis', '8–15 m o más', 'Gran porte (reservada para parques)'],
              ['14 Guapinol', 'Hymenaea courbaril', '> 20 m', 'Gran porte (reservada para parques)'],
              ['15 Roble encino', 'Quercus corrugata', '> 25 m', 'Gran porte (reservada para parques)'],
              ['16 Tirrá', 'Ulmus mexicana', '> 30 m', 'Gran porte (reservada para parques)'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-5-02',
            code: 'G2.5-02',
            label: 'Tabla gráfica de 16 especies y cortes comparativos de gran porte',
            pageRef: 'págs. 58–60',
            description: 'Índice visual de las 16 especies, especies de gran porte para parques y cortes comparativos.',
            media: [
              plate('g2-5-p058', 'G2.5-02A', 58, 'Tabla maestra gráfica de 16 especies botánicas'),
              plate('g2-5-p059', 'G2.5-02B', 59, 'Especies de gran porte reservadas para parques (12–16)'),
              plate('g2-5-p060', 'G2.5-02C', 60, 'Cortes comparativos de porte y espacio urbano requerido'),
            ],
          },
        ],
      },
      {
        id: 'prop-soporte-fichas-botanicas',
        title: 'Fichas Botánicas Detalladas (Especies 01–11)',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 61–69',
        paragraphs: [
          'Las fichas 01 a 11 especifican para aceras, antejardines y corredores urbanos la morfología de copa, follaje y tronco, floración y fructificación, fauna asociada, ubicación recomendada, espacio mínimo sugerido (≥ 2,0×2,0 m; ≥ 1,5×1,5 m; ≥ 1,2×1,2 m; ≥ 1,0×1,0 m; ≥ 0,8 m) y pautas de manejo.',
        ],
        bullets: [
          {
            lead: 'Advertencia de manejo — Especie 11 Lantana (Lantana camara)',
            text: 'El documento registra expresamente la toxicidad de los frutos verdes de Lantana camara cuando se ubica junto a áreas de juegos infantiles.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-5-03',
            code: 'G2.5-03',
            label: 'Fichas visuales y fotografías botánicas de las especies 01–11',
            pageRef: 'págs. 61–69',
            description: '9 láminas completas con alzados a escala gráfica, raíz, fichas técnicas y fotografía de cada especie.',
            media: [
              plate('g2-5-p061', 'G2.5-03A', 61, '01 Sotacaballo (Zygia longifolia) — Ficha botánica'),
              plate('g2-5-p062', 'G2.5-03B', 62, '02 Almendro de río (Andira inermis) — Ficha botánica'),
              plate('g2-5-p063', 'G2.5-03C', 63, '03 Cirrí colorado (Mauria heterophylla) — Ficha botánica'),
              plate('g2-5-p064', 'G2.5-03D', 64, '04 Aguacatillo (Persea caerulea) — Ficha botánica'),
              plate('g2-5-p065', 'G2.5-03E', 65, '05 Jorco (Garcinia intermedia) — Ficha botánica'),
              plate('g2-5-p066', 'G2.5-03F', 66, '06 Güitite (Acnistus arborescens) — Ficha botánica'),
              plate('g2-5-p067', 'G2.5-03G', 67, '07 Tucuico (Ardisia revoluta) — Ficha botánica'),
              plate('g2-5-p068', 'G2.5-03H', 68, '08 Acerola (Malpighia glabra) — Ficha botánica'),
              plate('g2-5-p069', 'G2.5-03I', 69, '09–11 Flores para franjas verdes (Rabo de gato rosa, morada y Lantana)'),
            ],
          },
        ],
      },
      {
        id: 'prop-soporte-luminarias',
        title: 'Mobiliario Urbano — Luminarias (Sylvania Costa Rica)',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 70–71',
        bullets: [
          {
            lead: '5 Criterios de diseño de iluminación (pág. 70)',
            text: '01 Escala 3–4 m / 6–8 m · 02 Entre copas · 03 Sol para el panel · 04 Color ≤ 4000 K junto a arbolado · 05 Resistencia IP65–IP66 / IK08.',
          },
        ],
        tables: [
          {
            title: 'Modelos especificados — Sylvania Costa Rica (pág. 71)',
            headers: ['Modelo', 'Código / Referencia'],
            rows: [
              ['LED Street ZD229', 'P29971–P29979'],
              ['Kit Solar ZD229', 'P38340 / P38332'],
              ['Inti Solar II', 'P40422'],
              ['Inti Yard LED', 'P23132'],
            ],
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-5-04a',
            code: 'G2.5-04A',
            label: 'Criterios de diseño y tabla técnica completa de luminarias Sylvania',
            pageRef: 'págs. 70–71',
            description: '5 criterios de implantación lumínica y matriz técnica de 11 filas para los 4 modelos Sylvania Costa Rica.',
            media: [
              plate('g2-5-p070', 'G2.5-04A', 70, 'Luminarias — 5 criterios de diseño junto al arbolado'),
              plate('g2-5-p071', 'G2.5-04B', 71, 'Luminarias Sylvania Costa Rica — Fichas técnicas completas'),
            ],
          },
        ],
      },
      {
        id: 'prop-soporte-bancas-creditos',
        title: 'Mobiliario Urbano — Bancas de Madera Plástica y Créditos Técnicos',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 72–73',
        tables: [
          {
            title: 'Bancas de madera plástica — Modelos y especificaciones (pág. 72)',
            headers: ['Modelo / Parámetro', 'Especificación documental'],
            rows: [
              ['Modelo A', 'Con respaldo y braceras (1,50 / 1,20 m)'],
              ['Modelo B', 'Sin respaldo (1,20 m)'],
              ['Modelo C', 'Perimetral de árbol (Ø 2,10 m ext / Ø 1,20 m int)'],
              ['Materialidad y rango térmico', 'Plástico 100% reciclado · resistencia -40 °C a 70 °C'],
              ['Ergonomía y accesibilidad', 'Altura/ergonomía 0,43–0,45 m / 100–105° · espacio para silla de ruedas 0,90 × 1,20 m (Ley 7600)'],
              ['Proveedores referenciados', 'Producol · Bosque Plástico · Replacori'],
            ],
          },
        ],
        bullets: [
          {
            lead: 'Fuentes y créditos (pág. 73)',
            text: 'Jiménez, Q. (2013) · Ballestero, F. y Padilla, C. (2022) · Rutas Naturbanas · Municipalidad de Alajuela (2024) · Ley de Arbolado Urbano N.° 10939 · Sylvania Costa Rica · Producol · Bosque Plástico · Replacori · Ley 7600 · créditos Wikimedia Commons.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-5-04',
            code: 'G2.5-04B',
            label: 'Alzados técnicos de bancas de madera plástica (A, B, C) y fuentes',
            pageRef: 'págs. 72–73',
            description: 'Alzados acotados de bancas A, B y C, tabla de especificaciones y lámina de fuentes y créditos.',
            media: [
              plate('g2-5-p072', 'G2.5-04C', 72, 'Bancas de madera plástica (Modelos A, B y C) — Alzados y especificaciones'),
              plate('g2-5-p073', 'G2.5-04D', 73, 'Fuentes bibliográficas, normativas y créditos fotográficos'),
            ],
          },
        ],
      },
    ],
  },

  '2.6': {
    provenanceTag: '[DOCUMENTO · ENTREGA 3 (pp. 44–81)]',
    sourceFile: PDF_2,
    pageRef: 'págs. 74–80',
    cardHighlights: [
      'Casos de estudio: Raleigh (UDO), Miami 21, Texas El Paso y Ciudad Arcata',
      'Sub-transectos SmartCode vs. T5 (8–16 pisos) del Plan Regulador',
      '3 escenarios 3D: actual, tendencial y alterno (TA / TE y T6-12)',
    ],
    sections: [
      {
        id: 'prop-masa-zona-altura',
        title: '0.6 Masa y Volumetría — Recomendaciones: Zona de construcción y Altura',
        meta: 'ENTREGA 3 (pp. 44–81) · pág. 75',
        bullets: [
          {
            lead: 'Caso de estudio: Raleigh (UDO) Unified Development Ordinance',
            text: 'Lineamientos de zona de construcción y relación de altura sobre el frente urbano.',
          },
          {
            lead: 'Caso de estudio: Código de Zonificación Miami 21',
            text: 'Regulación por pisos (stories) en T6: diferencia entre pisos permitidos (1–8) y pisos extra por beneficio (9–12), con retiros escalonados hacia colindancias según condición (0\'/30\', 0\'/10\'/30\', 6\'/26\', 10% prof. lote/26\'/46\').',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-6-01',
            code: 'G2.6-01',
            label: 'Esquemas volumétricos Raleigh (UDO) y Miami 21 (T6 y retiros escalonados)',
            pageRef: 'pág. 75',
            description: 'Diagramas normativos de pisos permitidos/bonificados y escalonamientos colindantes.',
            media: [
              plate('g2-6-p075', 'G2.6-01', 75, 'Recomendaciones — Zona de construcción y Altura (Raleigh UDO y Miami 21)'),
            ],
          },
        ],
      },
      {
        id: 'prop-masa-subtransectos-luz',
        title: 'Sub-transectos, Luz y Escala Humana (Texas El Paso y Ciudad Arcata)',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 76–77',
        paragraphs: [
          'Crítica comparativa frente al Plan Regulador de Montes de Oca: mientras la propuesta municipal fija en T5 un máximo base de 8 pisos e incentivable hasta 16 pisos, el caso de estudio de Texas El Paso subdivide los transectos mediante SmartCode para graduar las alturas.',
        ],
        tables: [
          {
            title: 'Comparación SmartCode — Código de Zonificación Texas El Paso (pág. 76)',
            headers: ['Referente / Sub-transecto', 'Altura en pisos', 'Rol en la gradación urbana'],
            rows: [
              ['Plan Regulador Montes de Oca — T5', 'Máx. 8 pisos (incentivable hasta 16 pisos)', 'Escala criticada por salto de densidad'],
              ['SmartCode — T4 Urbano General', '2–3 pisos', 'Transición residencial / mixta de baja intensidad'],
              ['SmartCode — T4O Urbano General - Abierto', '2–3 pisos', 'Sub-transecto abierto de baja-media intensidad'],
              ['SmartCode — T5 Centro Urbano', '2–5 pisos', 'Centro urbano contenido a escala peatonal'],
              ['SmartCode — T5O Centro Urbano - Abierto', '2–6 pisos', 'Centro urbano abierto con gradación controlada'],
            ],
          },
        ],
        bullets: [
          {
            lead: 'Caso de estudio: Código de Zonificación Ciudad Arcata (pág. 77)',
            text: 'Crecimiento controlado de densidad media con máximo de 8 pisos en sectores comerciales, hasta 5 pisos en áreas de transición residencial y retranqueos en pisos superiores para resguardar la luz natural, la escala humana y el gradiente SmartCode.',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-6-02',
            code: 'G2.6-02',
            label: 'Diagramas SmartCode (Texas El Paso) y retranqueo por luz y escala (Arcata)',
            pageRef: 'págs. 76–77',
            description: 'Cortes y matrices gráficas comparativas de sub-transectos, luz natural y escala humana.',
            media: [
              plate('g2-6-p076', 'G2.6-02A', 76, 'Sub-transectos — Caso Código de Zonificación Texas El Paso'),
              plate('g2-6-p077', 'G2.6-02B', 77, 'Luz y escala humana — Caso Código de Zonificación Ciudad Arcata'),
            ],
          },
        ],
      },
      {
        id: 'prop-masa-escenarios-3d',
        title: 'Tres Escenarios Volumétricos 3D — Actual, Tendencial y Alterno',
        meta: 'ENTREGA 3 (pp. 44–81) · págs. 78–80',
        bullets: [
          {
            lead: 'Escenario actual (pág. 78)',
            text: 'Estado existente de densificación y hitos urbanos en el ámbito de estudio: Mall San Pedro, ICE, Universidad de Costa Rica, Parque John F. Kennedy y Plaza Máximo Fernández.',
          },
          {
            lead: 'Escenario tendencial — Plan Regulador según Altura Incentivable Máxima (pág. 79)',
            text: 'Proyecta un crecimiento tipo mosaico que rompe los anillos concéntricos: el Transecto 5 alcanza la máxima densidad al mismo nivel que T6, y el Viaducto Segunda República concentra densificación máxima en sus colindancias (T3, T4, T5, T6).',
          },
          {
            lead: 'Escenario alterno — Contrapropuesta de Arquistudio (pág. 80)',
            text: 'Articula tres criterios espaciales: 1) Control del T6 siguiendo el modelo Miami 21 para zonas T6-12; 2) Transecto de Amortiguación (TA / TE) como transición que separa la ciudad del viaducto en pro de usos vehiculares; 3) Densificación concéntrica ordenada (T3, T4, T5, T6, TA, TE).',
          },
        ],
        graphicSlots: [
          {
            id: 'slot-g2-6-03',
            code: 'G2.6-03',
            label: 'Capturas comparativas 3D: Escenario actual, tendencial y alterno',
            pageRef: 'págs. 78–80',
            description: 'Vistas isométricas completas de los tres modelos volumétricos 3D con código cromático por transecto.',
            media: [
              plate('g2-6-p078', 'G2.6-03A', 78, 'Escenario actual — Modelo 3D del estado existente'),
              plate('g2-6-p079', 'G2.6-03B', 79, 'Escenario tendencial — Plan Regulador según Altura Incentivable Máxima'),
              plate('g2-6-p080', 'G2.6-03C', 80, 'Escenario alterno — Contrapropuesta de Arquistudio (T6-12 y TA / TE)'),
            ],
          },
        ],
      },
    ],
  },
};
