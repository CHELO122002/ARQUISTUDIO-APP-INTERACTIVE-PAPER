import { NodeDocumentContent } from '../types/canvas';

export const INTRO_DOCUMENT_CONTENT: Record<'0.1' | '0.2' | '0.3' | '0.4', NodeDocumentContent> = {
  '0.1': {
    provenanceTag: '[DOCUMENTO · INTRODUCCION.pdf]',
    sourceFile: 'INTRODUCCION.pdf',
    pageRef: 'pág. 1',
    cardHighlights: [
      'Fase 1: Diagnóstico territorial (T4, T5, T6)',
      'Fase 2: Seis hallazgos críticos',
      'Fase 3: Enfoque FBC y P.U.E.',
    ],
    sections: [
      {
        id: 'intro-resumen-general',
        title: '1. Introducción — Resumen y Antecedentes',
        meta: 'INTRODUCCION.pdf · pág. 1',
        paragraphs: [
          'Este estudio ofrece un análisis crítico de la propuesta del nuevo Plan Regulador del distrito de San Pedro de Montes de Oca.',
        ],
      },
      {
        id: 'intro-fase-1',
        title: 'Fase 1',
        meta: 'Diagnóstico territorial · pág. 1',
        paragraphs: [
          'La investigación inició con el diagnóstico territorial del distrito, sectorizado en cuatro subáreas dominadas por los Transectos 4, 5 y 6, con el fin de establecer una base de conocimiento sólida e integral.',
        ],
      },
      {
        id: 'intro-fase-2',
        title: 'Fase 2',
        meta: 'Evaluación reglamentaria · pág. 1',
        paragraphs: [
          'Posteriormente, se evaluó a fondo el contenido de los reglamentos propuestos, identificando seis hallazgos críticos sobre las implicaciones físicas de su aplicación. Estas observaciones advierten sobre riesgos potenciales en aspectos clave del desarrollo local: la configuración de la forma urbana, la calidad del espacio público, la interfaz entre los edificios y la calle, y el desempeño de los sistemas de movilidad.',
        ],
      },
      {
        id: 'intro-fase-3',
        title: 'Fase 3',
        meta: 'Respuesta propositiva · pág. 1',
        paragraphs: [
          'El análisis previo evidenció que la regulación propuesta aborda de manera fragmentada la relación entre movilidad, calle, edificación y espacio público.',
          'Como respuesta, se formulan diseños y regulaciones bajo el enfoque de Código Basado en la Forma (FBC) y Proyectos Urbanos Estratégicos (P.U.E) con el fin de complementar el Plan Regulador propuesto y garantizar la proyección de espacios públicos de calidad.',
        ],
      },
    ],
  },
  '0.2': {
    provenanceTag: '[DOCUMENTO · INTRODUCCION.pdf]',
    sourceFile: 'INTRODUCCION.pdf',
    pageRef: 'pág. 1',
    cardHighlights: [
      'Reglamento de Zonificación',
      'Reglamento de Renovación Urbana',
      'Reglamento de Vialidad y Movilidad',
      'Reglamento de Espacios Públicos y Paisaje',
    ],
    sections: [
      {
        id: 'antecedentes-contexto',
        title: 'Contexto del Análisis Crítico',
        meta: 'San Pedro de Montes de Oca · pág. 1',
        paragraphs: [
          'Este estudio ofrece un análisis crítico de la propuesta del nuevo Plan Regulador del distrito de San Pedro de Montes de Oca.',
          'El análisis se limita al distrito de San Pedro de Montes de Oca, enfocándose específicamente en cuatro subáreas ubicadas al oeste del distrito (abarcando desde Barrio Dent hasta el sector de la Universidad Latina).',
          'Se estudió el Plan Regulador completo y se limitó el análisis de la propuesta del Plan Regulador de Montes de Oca a los siguientes reglamentos, centrando la indagación a lo relevante a la producción de espacio público y forma urbana:',
        ],
      },
      {
        id: 'antecedentes-reglamentos',
        title: 'Los 4 Reglamentos Evaluados',
        meta: 'Propuesta del Plan Regulador de Montes de Oca · pág. 1',
        bullets: [
          {
            lead: 'Reglamento de Zonificación',
            text: 'Evaluado dentro del ámbito de análisis en relación con la producción de espacio público y forma urbana.',
          },
          {
            lead: 'Reglamento de Renovación Urbana',
            text: 'Evaluado dentro del ámbito de análisis en relación con la producción de espacio público y forma urbana.',
          },
          {
            lead: 'Reglamento de Vialidad y Movilidad',
            text: 'Evaluado dentro del ámbito de análisis en relación con la producción de espacio público y forma urbana.',
          },
          {
            lead: 'Reglamento de Espacios Públicos y Paisaje',
            text: 'Evaluado dentro del ámbito de análisis en relación con la producción de espacio público y forma urbana.',
          },
        ],
      },
    ],
  },
  '0.3': {
    provenanceTag: '[DOCUMENTO · INTRODUCCION.pdf]',
    sourceFile: 'INTRODUCCION.pdf',
    pageRef: 'págs. 1–2',
    cardHighlights: [
      'Meta de Investigación -> Alcances',
      'Objetivo General',
      '3 Objetivos Específicos',
    ],
    sections: [
      {
        id: 'meta-alcances',
        title: 'Meta de Investigación — Alcances',
        meta: 'INTRODUCCION.pdf · págs. 1–2',
        paragraphs: [
          'El análisis se limita al distrito de San Pedro de Montes de Oca, enfocándose específicamente en cuatro subáreas ubicadas al oeste del distrito (abarcando desde Barrio Dent hasta el sector de la Universidad Latina).',
          'Se estudió el Plan Regulador completo y se limitó el análisis de la propuesta del Plan Regulador de Montes de Oca a los siguientes reglamentos: Reglamento de Zonificación, Reglamento de Renovación Urbana, Reglamento de Vialidad y Movilidad y Reglamento de Espacios Públicos y Paisaje; centrando la indagación a lo relevante a la producción de espacio público y forma urbana.',
          'En cuanto al nivel propositivo de esta investigación, se definen los siguientes alcances:',
        ],
        bullets: [
          {
            text: 'Proyectar la densidad máxima por transecto (en las subáreas de estudio) según lo planteado en el Plan Regulador y generar un contraste que evidencie la necesidad de regulaciones más robustas referentes a la construcción de un espacio público de calidad.',
          },
          {
            text: 'Definir lineamientos urbanos bajo el enfoque de Código Basado en la Forma (FBC), tipologías viales e interfaz edificio-calle,',
          },
          {
            text: 'Formular a nivel conceptual Proyectos Urbanos Estratégicos (P.U.E.) para articular el espacio público y la movilidad a escala humana.',
          },
        ],
      },
      {
        id: 'alcances-caracter',
        title: 'Carácter del Entregable',
        meta: 'pág. 2',
        paragraphs: [
          'El entregable actúa como un complemento a lo planteado por la Municipalidad de Montes de Oca, no como un reemplazo. Al ser una investigación de carácter académico, el estudio llega a un nivel propositivo y de diseño urbano conceptual.',
        ],
      },
      {
        id: 'objetivo-general',
        title: 'Objetivo General',
        meta: 'pág. 2',
        paragraphs: [
          'Articular la forma urbana y el espacio público de calidad en el distrito de San Pedro de Montes de Oca mediante estrategias urbano-normativas basadas en el Código Basado en la Forma (FBC) y proyectos urbanos estratégicos que integren movilidad, calle, edificación y entorno construido a escala humana.',
        ],
      },
      {
        id: 'objetivos-especificos',
        title: 'Objetivos Específicos',
        meta: 'pág. 2',
        bullets: [
          {
            text: 'Construir escenarios que permitan contrastar los posibles resultados territoriales y morfológicos de mantener la tendencia actual frente a la aplicación de las estrategias urbano-normativas propuestas.',
          },
          {
            text: 'Establecer tipologías de derechos de vía y criterios de interfaz edificio-calle que produzcan resultados físicos previsibles.',
          },
          {
            text: 'Articular la escala territorial mediante proyectos urbanos estratégicos que operen sobre ámbitos prioritarios, donde se concentran oportunidades de conectividad, espacio público y transformación del tejido urbano',
          },
        ],
      },
    ],
  },
  '0.4': {
    provenanceTag: '[DOCUMENTO · INTRODUCCION.pdf]',
    sourceFile: 'INTRODUCCION.pdf',
    pageRef: 'págs. 2–4',
    cardHighlights: [
      '1. Espacio público y POPS (Gehl, 2010; Kayden, 2000)',
      '2. Caminabilidad y LTS (Yu et al., 2024; Mekuria et al., 2012; Dahal et al., 2026)',
      '3. Regulación FBC: 6 componentes (Camacho Mosheim y Ulloa Dormond, 2026)',
    ],
    sections: [
      {
        id: 'marco-eje-1',
        title: '1. Espacio público, escala humana y coproducción público-privada',
        meta: 'Jan Gehl (2010) · Jerold S. Kayden (2000) · págs. 2–3',
        paragraphs: [
          'Desde la perspectiva de la escala humana desarrollada por Jan Gehl (2010), la vitalidad del espacio público depende de que la forma urbana responda al peatón, favoreciendo actividades necesarias, opcionales y sociales mediante bordes activos, proximidad, microclima confortable y continuidad espacial. Cuando el diseño urbano privilegia el flujo vehicular rápido o fragmenta los recorridos con muros ciegos y grandes retiros vacíos, la calle pierde su condición de lugar de estancia y convivencia.',
          'A esta dimensión socioespacial se suma el papel creciente de los espacios públicos de propiedad privada (Privately Owned Public Spaces, o POPS), analizados sistemáticamente por Jerold S. Kayden (2000). Kayden demuestra que los incentivos urbanísticos —como bonificaciones volumétricas a cambio de plazas o áreas abiertas de uso público— pueden ampliar la oferta de espacio abierto en tejidos densos, pero su éxito depende de normas claras, diseño accesible, amenidades reales y mecanismos efectivos de cumplimiento y fiscalización. Sin eso, los espacios semiprivados corren el riesgo de volverse hostiles, excluyentes o subutilizados, diluyendo el beneficio colectivo que justificó la concesión normativa.',
          'En el contexto de Montes de Oca, la articulación entre espacio público tradicional (aceras, parques, plazas, corredores) y espacios de transición o apertura privada resulta clave para sostener vida urbana de calidad sin depender exclusivamente de la adquisición de suelo público.',
        ],
      },
      {
        id: 'marco-eje-2',
        title: '2. Caminabilidad, estrés ciclista y brecha entre diseño normativo y ejecución vial',
        meta: 'Yu et al. (2024) · Mekuria, Furth y Nixon (2012) · Dahal et al. (2026) · pág. 3',
        paragraphs: [
          'La caminabilidad no depende de un único atributo aislado, sino de la interacción entre oportunidades de desplazamiento y calidad de la experiencia peatonal. Yu et al. (2024), mediante un análisis con datos multifuente en Beijing, evidencian que la estructura de la red vial es uno de los factores más influyentes en la frecuencia de uso peatonal, junto con la densidad, la mezcla de usos, la conectividad y las condiciones microambientales y perceptuales del recorrido. Una red porosa, con cuadras proporcionadas, cruces seguros y aceras continuas y confortables amplía tanto la accesibilidad cotidiana como la disposición a caminar.',
          'En el ámbito de la movilidad ciclista, Mekuria, Furth y Nixon (2012) proponen evaluar las redes a partir del Level of Traffic Stress (LTS), reconociendo que la mayoría de la población ciclista —en particular quienes no tienen alta tolerancia al tráfico vehicular— requiere rutas de bajo estrés, segregadas o en calles tranquilas y con intersecciones resueltas. Una ciclovía o vía compartida aislada no garantiza el uso de la bicicleta si el recorrido exige tramos de alto estrés o cruces conflictivos que rompen la conectividad continua entre orígenes y destinos.',
          'Asimismo, la calidad de la calle y de la movilidad activa está condicionada por la brecha entre la norma o el diseño proyectado y su implementación real en obra. Dahal et al. (2026), al examinar la ejecución de diseños y especificaciones en distintos tipos de vías de la municipalidad de Suryabinayak, muestran que las deficiencias de coordinación institucional, la falta de capacidad técnica en la supervisión y la rigidez o ambigüedad de las especificaciones dificultan que los estándares viales se materialicen de forma homogénea en el territorio. Trasladado al análisis urbano, un plan regulador puede plantear secciones viales y espacios peatonales ambiciosos, pero su eficacia depende de criterios claros, factibilidad constructiva y seguimiento técnico durante la urbanización y la obra.',
        ],
      },
      {
        id: 'marco-eje-3',
        title: '3. Regulación morfológica mediante Form-Based Code (FBC)',
        meta: 'Camacho Mosheim y Ulloa Dormond (2026) · Los 6 componentes FBC · págs. 3–4',
        paragraphs: [
          'La presentación de Form-Based Code (Camacho Mosheim y Ulloa Dormond, 2026) parte de una crítica central a la zonificación convencional: los conceptos de forma urbana y espacio público suelen quedar ausentes o relegados cuando la norma se enfoca casi exclusivamente en el uso del suelo y en parámetros bidimensionales aislados. El FBC invierte esa lógica al regular prioritariamente la forma construida y su relación con la calle para producir entornos urbanos legibles, continuos y predecibles, independientemente de que el uso interior sea residencial, comercial, institucional o mixto.',
          'De acuerdo con el marco sintetizado en la presentación, la arquitectura normativa del FBC se estructura en componentes complementarios:',
        ],
        bullets: [
          {
            lead: 'Plan Regulador / Zonas T (Transecto)',
            text: 'Establece el mapa base y el gradiente de intensidad urbana (desde entornos más naturales o suburbanos hasta núcleos urbanos densos), vinculando las reglas de forma y vía a cada zona.',
          },
          {
            lead: 'Tipos de Calle (Street Types)',
            text: 'Definen el diseño físico de la vía pública mediante su sección transversal (calzada, acera, franja arbórea o de jardín, ciclovía, mediana), paisaje urbano, prioridad modal (peatón, bicicleta, transporte público, automóvil) y relación con los bordes edificados.',
          },
          {
            lead: 'Tipos de Fachada Pública (Frontage Types)',
            text: 'Regulan la franja de transición entre el lote privado y el espacio público —mediante retiros, tipo de borde (porch, stoop, forecourt, shopfront, awning, arcade) y transparencia o activación visual— para asegurar que el edificio aporte vitalidad y protección climática a la calle.',
          },
          {
            lead: 'Tipos de Edificio (Building Types)',
            text: 'Clasifican las tipologías según escala, implantación y parámetros como cobertura del lote (lot coverage), línea de construcción o retiro (build-to line / setback), altura en pisos, transparencia en planta baja y ubicación del estacionamiento (evitando que el frente peatonal quede dominado por cocheras o aparcamientos visibles).',
          },
          {
            lead: 'Reglas de Masa y Volumetría',
            text: 'Controlan la envolvente tridimensional, el índice de edificabilidad o aprovechamiento, la cobertura, los planos de cielo o escalonamientos (step-backs), los basamentos (podium) y la articulación de fachadas para resguardar escala humana, asoleamiento, ventilación y perfil urbano.',
          },
          {
            lead: 'Matrices Gráfico-Normativas',
            text: 'Integran reglas visuales y parámetros verificables (obligatorio, permitido, opcional o prohibido por zona o tipo) para reducir la ambigüedad normativa y facilitar la lectura técnica, municipal y ciudadana.',
          },
        ],
      },
    ],
  },
};
