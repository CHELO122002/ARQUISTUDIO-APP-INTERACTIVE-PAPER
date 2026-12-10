import { GlossaryTerm, NodeDocumentContent } from '../types/canvas';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'building-frontage',
    term: 'Building Frontage (Frente de fachada)',
    category: 'Fachada e Interfaz',
    pageRef: 'pág. 04',
    definition:
      'Se refiere a la porción de la fachada del edificio que da directamente hacia el espacio público (la calle, plaza o parque). Define la relación directa del edificio con la acera.',
  },
  {
    id: 'building-placement',
    term: 'Building Placement (Ubicación del edificio)',
    category: 'Implantación y Forma',
    pageRef: 'pág. 04',
    definition:
      'Determina exactamente dónde debe colocarse el edificio dentro de su parcela o lote. Define las reglas sobre los retiros y la alineación general con respecto al espacio público circundante.',
  },
  {
    id: 'build-to-line',
    term: 'Build to Line (Línea de edificación obligatoria)',
    category: 'Implantación y Forma',
    pageRef: 'pág. 04',
    definition:
      'Línea obligatoria sobre la cual debe construirse la fachada para mantener la continuidad de la calle.',
  },
  {
    id: 'fbc',
    term: 'Códigos basados en la forma (Form Based Codes - FBC)',
    category: 'Enfoque FBC',
    pageRef: 'pág. 04',
    definition:
      'Herramienta de regulación urbanística que prioriza la forma física y la escala de los edificios en su relación con el espacio público, en lugar del uso del suelo.',
  },
  {
    id: 'fachada-blanda',
    term: 'Fachada Blanda',
    category: 'Fachada e Interfaz',
    pageRef: 'pág. 04',
    definition:
      'Es aquella que cuenta con un alto grado de aberturas, transparencia, accesos frecuentes y usos mixtos en planta baja (como comercios, ventanales o terrazas), lo que estimula la interacción visual y peatonal con la calle.',
  },
  {
    id: 'fachada-ciega',
    term: 'Fachada Ciega',
    category: 'Fachada e Interfaz',
    pageRef: 'pág. 04',
    definition:
      'Muro sin aberturas ni accesos que genera una barrera visual inerte e insegura para el peatón.',
  },
  {
    id: 'forma-urbana',
    term: 'Forma urbana',
    category: 'Implantación y Forma',
    pageRef: 'pág. 04',
    definition:
      'Configuración tridimensional y espacial de una ciudad. Incluye la disposición de las manzanas, la red viaria, los espacios abiertos, la altura y el volumen de los edificios.',
  },
  {
    id: 'medianeras',
    term: 'Medianeras',
    category: 'Implantación y Forma',
    pageRef: 'pág. 05',
    definition:
      'Paredes compartidas entre edificios contiguos que delimitan las propiedades adosadas.',
  },
  {
    id: 'permeabilidad',
    term: 'Permeabilidad',
    category: 'Fachada e Interfaz',
    pageRef: 'pág. 05',
    definition:
      'Se refiere al grado en que la envolvente de un edificio permite la conexión, tanto física como visual, entre el interior privado y el espacio público de la calle.',
  },
  {
    id: 'predictable-physical-outcomes',
    term: 'Predictable physical outcomes (Resultados físicos predecibles)',
    category: 'Enfoque FBC',
    pageRef: 'pág. 04',
    definition:
      'Significa que, al aplicar la normativa, las autoridades y la comunidad pueden anticipar con certeza cómo se verá, se sentirá y funcionará físicamente el espacio construido resultante.',
  },
  {
    id: 'sistema-de-incentivos',
    term: 'Sistema de Incentivos',
    category: 'Enfoque FBC',
    pageRef: 'pág. 05',
    definition:
      'Mecanismo de regulación urbanística que permite a los desarrolladores inmobiliarios obtener derechos adicionales (como mayor altura, densidad o edificabilidad) a cambio de proporcionar elementos de beneficio público.',
  },
  {
    id: 'transectos-urbanos',
    term: 'Transectos urbanos',
    category: 'Enfoque FBC',
    pageRef: 'pág. 05',
    definition:
      'Metodología de planificación que organiza el territorio en una gradación ambiental y morfológica, desde los entornos totalmente naturales (T1) hasta los centros urbanos de alta densidad e intensidad (T6).',
  },
];

export const GLOSSARY_DOCUMENT_CONTENT: NodeDocumentContent = {
  provenanceTag: '[DOCUMENTO · GLOSARIO.pdf]',
  sourceFile: 'GLOSARIO.pdf',
  pageRef: 'págs. 04–05',
  cardHighlights: GLOSSARY_TERMS.map((item) => item.term),
  sections: [],
  glossaryTerms: GLOSSARY_TERMS,
};
