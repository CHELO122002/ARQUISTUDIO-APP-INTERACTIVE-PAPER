export type PhaseId = 'intro-0' | 'glosario-05' | 'fase-1' | 'fase-2' | 'fase-3';

export type CameraTarget = 'overview' | PhaseId;

export type DocumentStatus = 'pending_document' | 'pending_drive' | 'pending_skp' | 'populated';

export interface PhaseTheme {
  primary: string;
  accent: string;
  softBg: string;
  border: string;
  textOnPrimary: string;
  secondaryTextOnPrimary?: string;
}

export interface GraphicPlate {
  id: string;
  code: string;
  title: string;
  src: string;
  pageRef: string;
  sourceFile: string;
  caption?: string;
}

export interface SubSlotReservation {
  id: string;
  label: string;
  placeholder: string;
  previewSrc?: string;
  plateCount?: number;
}

export interface DocumentBulletItem {
  lead?: string;
  text: string;
}

export interface DocumentTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface GraphicSlotReservation {
  id: string;
  code: string;
  label: string;
  pageRef: string;
  description: string;
  media?: GraphicPlate[];
}

export interface DocumentSection {
  id: string;
  title: string;
  meta?: string;
  paragraphs?: string[];
  bullets?: DocumentBulletItem[];
  tables?: DocumentTable[];
  graphicSlots?: GraphicSlotReservation[];
}

export type GlossaryCategory =
  | 'Enfoque FBC'
  | 'Implantación y Forma'
  | 'Fachada e Interfaz';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: GlossaryCategory;
  pageRef: 'pág. 04' | 'pág. 05';
  definition: string;
}

export interface NodeDocumentContent {
  provenanceTag: string;
  sourceFile: string;
  pageRef: string;
  cardHighlights: string[];
  sections: DocumentSection[];
  glossaryTerms?: GlossaryTerm[];
}

export interface CanvasNode {
  id: string;
  phaseId: PhaseId;
  code: string;
  title: string;
  subtitle: string;
  expectedSource: string;
  status: DocumentStatus;
  statusMessage: string;
  /** Local coordinates inside the parent PhaseBoard (px) */
  rect: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  /** Optional structural sub-containers reserved for Fase 1 / Fase 2 */
  reservedSlots?: SubSlotReservation[];
  /** Populated documentary payload (strictly from official PDFs) */
  documentContent?: NodeDocumentContent;
}

export interface PhaseBoardData {
  id: PhaseId;
  phaseNumber: string;
  shortLabel: string;
  title: string;
  rangeLabel: string;
  expectedPdf: string;
  theme: PhaseTheme;
  /** World coordinates on the infinite canvas (px) */
  worldRect: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  nodes: CanvasNode[];
  bannerText?: string;
}

export interface FlowConnector {
  id: string;
  fromPhase: PhaseId;
  toPhase: PhaseId;
  path: string;
  color: string;
  dashed?: boolean;
  label?: string;
}

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
  isAnimating: boolean;
}
