import { Minus, Plus, Scan } from 'lucide-react';
import { CameraTarget, PhaseId } from '../types/canvas';

interface FloatingHudProps {
  activeTarget: CameraTarget;
  zoom: number;
  onSelectTarget: (target: CameraTarget) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}

const HUD_PILLS: Array<{
  id: PhaseId;
  mobileLabel: string;
  desktopLabel: string;
  color: string;
}> = [
  {
    id: 'intro-0',
    mobileLabel: 'Intro',
    desktopLabel: 'Intro',
    color: '#111827',
  },
  {
    id: 'glosario-05',
    mobileLabel: 'Glosario',
    desktopLabel: 'Glosario',
    color: '#334155',
  },
  {
    id: 'fase-1',
    mobileLabel: 'Hallazgos',
    desktopLabel: 'Hallazgos',
    color: '#0D2C54',
  },
  {
    id: 'fase-2',
    mobileLabel: 'Propuesta',
    desktopLabel: 'Propuesta',
    color: '#3D7A5D',
  },
  {
    id: 'fase-3',
    mobileLabel: '3D',
    desktopLabel: 'Modelo 3D',
    color: '#D94E28',
  },
];

export function FloatingHud({
  activeTarget,
  zoom,
  onSelectTarget,
  onZoomIn,
  onZoomOut,
  onReset,
}: FloatingHudProps) {
  const zoomPercent = Math.round(zoom * 100);

  return (
    <>
      {/* Desktop Zoom & Fit-All Rail (Left Middle) */}
      <div
        role="group"
        aria-label="Controles de zoom y encuadre"
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 flex-col bg-white/95 backdrop-blur-sm border border-[#E5E5E5] rounded-lg shadow-[0_6px_20px_rgba(17,24,39,0.08)] overflow-hidden"
      >
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Acercar"
          title="Acercar (+)"
          className="w-11 h-11 flex items-center justify-center text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer border-b border-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0D2C54]"
        >
          <Plus className="w-4 h-4" />
        </button>
        <div
          className="w-11 py-1.5 flex items-center justify-center font-mono tabular-nums text-[11px] font-medium text-[#4B5563] border-b border-[#E5E5E5] select-none"
          title="Nivel de zoom actual"
        >
          {zoomPercent}%
        </div>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Alejar"
          title="Alejar (-)"
          className="w-11 h-11 flex items-center justify-center text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer border-b border-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0D2C54]"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Encuadrar todo"
          title="Encuadrar todo (0)"
          className="w-11 h-11 flex items-center justify-center text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0D2C54]"
        >
          <Scan className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Right Thumb Column (+, -, Encuadrar todo) with generous clearance above the Dock */}
      <div
        role="group"
        aria-label="Controles táctiles de zoom y encuadre"
        className="flex md:hidden fixed right-3 bottom-[calc(max(16px,env(safe-area-inset-bottom))+80px)] z-20 flex-col bg-white/95 backdrop-blur-md border border-[#D1D5DB] rounded-2xl shadow-[0_8px_24px_rgba(17,24,39,0.12)] overflow-hidden"
      >
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Acercar"
          title="Acercar"
          className="w-12 h-12 flex items-center justify-center text-[#111827] active:bg-[#E5E7EB] border-b border-[#E5E5E5]"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Alejar"
          title="Alejar"
          className="w-12 h-12 flex items-center justify-center text-[#111827] active:bg-[#E5E7EB] border-b border-[#E5E5E5]"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Encuadrar todo"
          title="Encuadrar todo"
          className="w-12 h-12 flex items-center justify-center text-[#111827] active:bg-[#E5E7EB]"
        >
          <Scan className="w-4 h-4" />
        </button>
      </div>

      {/* Unified Floating Bottom Dock — 5 Visible Pills, Zero Scrollbar */}
      <nav
        aria-label="Navegación rápida de cámara por módulo"
        className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 max-w-[94vw]"
      >
        <div className="flex flex-nowrap items-center justify-between gap-0.5 sm:gap-1 md:gap-1.5 p-1 md:p-1.5 bg-white/95 backdrop-blur-md border border-[#D1D5DB] rounded-full shadow-[0_10px_30px_rgba(17,24,39,0.14)] overflow-hidden">
          {HUD_PILLS.map((pill) => {
            const isActive = activeTarget === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => onSelectTarget(pill.id)}
                aria-pressed={isActive}
                style={
                  isActive
                    ? { backgroundColor: pill.color, color: '#FFFFFF' }
                    : undefined
                }
                className={`min-h-[44px] md:min-h-[40px] px-2 sm:px-3 md:px-4 rounded-full font-sans text-[11px] sm:text-xs font-semibold tracking-[-0.01em] md:tracking-normal whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] ${
                  isActive
                    ? 'shadow-sm'
                    : 'text-[#111827] hover:bg-[#F3F4F6] active:bg-[#E5E7EB]'
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: isActive ? 'rgba(255,255,255,0.92)' : pill.color,
                  }}
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0"
                />
                <span className="md:hidden">{pill.mobileLabel}</span>
                <span className="hidden md:inline">{pill.desktopLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
