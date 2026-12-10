export type TransectCode = 'T1' | 'T2' | 'T3' | 'T4' | 'T5' | 'T6' | 'TA' | 'TE';

export interface TransectNormativeSpec {
  code: TransectCode;
  name: string;
  color: string;
  textColor: string;
  manzanaMax: string;
  loteMin: string;
  coberturaMax: string;
  frenteMin: string;
  retiroFrontal: string;
  tapiasYEstacionamiento: string;
  alturasModeladas: string;
  alturasArray: number[];
}

export type ModelScenarioId = 'estado-existente' | 'transectos-2' | 'escenario-prospectivo';

export interface SketchfabModelSpec {
  id: ModelScenarioId;
  label: string;
  shortLabel: string;
  sourceTitle: string;
  shortUrl: string;
  modelUid: string;
  embedUrl: string;
  description: string;
}

export const SKETCHFAB_3D_MODELS: SketchfabModelSpec[] = [
  {
    id: 'estado-existente',
    label: 'Estado Existente',
    shortLabel: 'Estado Existente',
    sourceTitle: 'Montes de Oca · Estado Existente',
    shortUrl: 'https://skfb.ly/pRq7x',
    modelUid: 'b54753d43cca4c3b8f52e64965db8e09',
    embedUrl:
      'https://sketchfab.com/models/b54753d43cca4c3b8f52e64965db8e09/embed?autostart=1&preload=1&ui_theme=light',
    description: 'Levantamiento tridimensional del estado existente en Montes de Oca.',
  },
  {
    id: 'transectos-2',
    label: 'Transectos 2',
    shortLabel: 'Transectos 2',
    sourceTitle: 'Modelo 3D Transectos 2',
    shortUrl: 'https://skfb.ly/pRqpV',
    modelUid: '3f21975bfdee46b6bff319ba24d9375f',
    embedUrl:
      'https://sketchfab.com/models/3f21975bfdee46b6bff319ba24d9375f/embed?autostart=1&preload=1&ui_theme=light',
    description: 'Modelo 3D de clasificación por transectos (T3–T6, amortiguación y equipamiento).',
  },
  {
    id: 'escenario-prospectivo',
    label: 'Escenario Prospectivo',
    shortLabel: 'Prospectivo',
    sourceTitle: 'Modelo Prospectivo',
    shortUrl: 'https://skfb.ly/pRq7u',
    modelUid: 'b7658138153b4df4a943ae57799de4df',
    embedUrl:
      'https://sketchfab.com/models/b7658138153b4df4a943ae57799de4df/embed?autostart=1&preload=1&ui_theme=light',
    description: 'Escenario prospectivo de ordenamiento territorial y densificación urbana.',
  },
];

export const OFFICIAL_TRANSECT_SPECS: Record<TransectCode, TransectNormativeSpec> = {
  T1: {
    code: 'T1',
    name: 'T1 Natural',
    color: '#3B7A2A',
    textColor: '#FFFFFF',
    manzanaMax: '—',
    loteMin: '—',
    coberturaMax: '—',
    frenteMin: '—',
    retiroFrontal: '—',
    tapiasYEstacionamiento: 'Contexto natural en paleta de transectos',
    alturasModeladas: 'Conservación',
    alturasArray: [],
  },
  T2: {
    code: 'T2',
    name: 'T2 Rural',
    color: '#88C45E',
    textColor: '#111827',
    manzanaMax: '—',
    loteMin: '—',
    coberturaMax: '—',
    frenteMin: '—',
    retiroFrontal: '—',
    tapiasYEstacionamiento: 'Contexto rural en paleta de transectos',
    alturasModeladas: 'Baja densidad',
    alturasArray: [],
  },
  T3: {
    code: 'T3',
    name: 'T3 Suburbana',
    color: '#F7F3A0',
    textColor: '#111827',
    manzanaMax: 'Contexto',
    loteMin: 'Contexto',
    coberturaMax: 'Contexto',
    frenteMin: 'Contexto',
    retiroFrontal: 'Contexto',
    tapiasYEstacionamiento: 'Tejido suburbano adyacente del cantón',
    alturasModeladas: '2, 3, 4 y 5 pisos',
    alturasArray: [2, 3, 4, 5],
  },
  T4: {
    code: 'T4',
    name: 'T4 Urbana general',
    color: '#F5B841',
    textColor: '#111827',
    manzanaMax: '120 × 120 m',
    loteMin: '120 m²',
    coberturaMax: '75 %',
    frenteMin: '9 m',
    retiroFrontal: '3 m',
    tapiasYEstacionamiento: 'Sin tapias frontales opacas · Estacionamiento regulado',
    alturasModeladas: '3, 5, 8 y 10 pisos',
    alturasArray: [3, 5, 8, 10],
  },
  T5: {
    code: 'T5',
    name: 'T5 Centro urbano',
    color: '#F28B82',
    textColor: '#FFFFFF',
    manzanaMax: '100 × 100 m',
    loteMin: '120 m²',
    coberturaMax: '80 %',
    frenteMin: '6 m',
    retiroFrontal: '3 m',
    tapiasYEstacionamiento: 'Parqueo frontal prohibido · Cero tapias frontales',
    alturasModeladas: '3, 4, 8, 10, 12 y 16 pisos',
    alturasArray: [3, 4, 8, 10, 12, 16],
  },
  T6: {
    code: 'T6',
    name: 'T6 Núcleo urbano',
    color: '#7A3E33',
    textColor: '#FFFFFF',
    manzanaMax: '100 × 100 m',
    loteMin: '120 m²',
    coberturaMax: '85 %',
    frenteMin: '8 m',
    retiroFrontal: '4 m',
    tapiasYEstacionamiento: 'Parqueo frontal prohibido · Cero tapias frontales',
    alturasModeladas: '3, 5, 9, 14, 18, 22 y 24 pisos',
    alturasArray: [3, 5, 9, 14, 18, 22, 24],
  },
  TA: {
    code: 'TA',
    name: 'TA Amortiguación',
    color: '#5BA4CF',
    textColor: '#FFFFFF',
    manzanaMax: 'Transición',
    loteMin: 'Regulado',
    coberturaMax: 'Variable',
    frenteMin: 'Regulado',
    retiroFrontal: 'Variable',
    tapiasYEstacionamiento: 'Transecto de amortiguación urbana y ambiental',
    alturasModeladas: 'Transición',
    alturasArray: [],
  },
  TE: {
    code: 'TE',
    name: 'TE / DE Equipamiento',
    color: '#8C969E',
    textColor: '#FFFFFF',
    manzanaMax: 'Especial',
    loteMin: 'Institucional',
    coberturaMax: 'Regulada',
    frenteMin: 'Especial',
    retiroFrontal: 'Regulado',
    tapiasYEstacionamiento: 'Equipamiento / Distrito Especial institucional',
    alturasModeladas: 'Especial',
    alturasArray: [],
  },
};

export const TRANSECT_COLOR_STRIP_CODES: TransectCode[] = ['T3', 'T4', 'T5', 'T6', 'TA', 'TE'];

export const PUBLIC_SPACE_PALETTE = [
  { key: 'CALLE', label: 'Calles', color: '#4A4E54' },
  { key: 'ACERA', label: 'Aceras', color: '#D1D5DB' },
  { key: 'VERDE', label: 'Franja verde / áreas verdes', color: '#68A357' },
] as const;

export const COMPARATIVE_TRANSECT_CODES: Array<'T4' | 'T5' | 'T6'> = ['T4', 'T5', 'T6'];
