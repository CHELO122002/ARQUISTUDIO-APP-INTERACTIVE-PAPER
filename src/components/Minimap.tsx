import { Radar, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import type React from 'react';
import { PHASE_BOARDS, WORLD_BOUNDS } from '../data/phaseCatalog';
import { CameraState } from '../types/canvas';

interface MinimapProps {
  camera: CameraState;
  viewportSize: { width: number; height: number };
  onPanToWorldCenter: (worldX: number, worldY: number, animate?: boolean) => void;
}

const DESKTOP_MAP_WIDTH = 188;
const DESKTOP_MAP_HEIGHT = 122;
const MOBILE_MAP_WIDTH = 172;
const MOBILE_MAP_HEIGHT = 112;
const PADDING = 10;

interface RadarSurfaceProps {
  width: number;
  height: number;
  camera: CameraState;
  viewportSize: { width: number; height: number };
  onPanToWorldCenter: (worldX: number, worldY: number, animate?: boolean) => void;
}

function RadarSurface({
  width,
  height,
  camera,
  viewportSize,
  onPanToWorldCenter,
}: RadarSurfaceProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef(false);

  const scale = Math.min(
    (width - PADDING * 2) / WORLD_BOUNDS.width,
    (height - PADDING * 2) / WORLD_BOUNDS.height
  );

  const toMapX = (wx: number) => PADDING + (wx - WORLD_BOUNDS.x) * scale;
  const toMapY = (wy: number) => PADDING + (wy - WORLD_BOUNDS.y) * scale;

  const viewWorldX = -camera.x / camera.zoom;
  const viewWorldY = -camera.y / camera.zoom;
  const viewWorldW = viewportSize.width / camera.zoom;
  const viewWorldH = viewportSize.height / camera.zoom;

  const rectX = toMapX(viewWorldX);
  const rectY = toMapY(viewWorldY);
  const rectW = Math.max(8, viewWorldW * scale);
  const rectH = Math.max(8, viewWorldH * scale);

  const handlePointerToWorld = useCallback(
    (clientX: number, clientY: number, animate: boolean) => {
      const svg = svgRef.current;
      if (!svg) return;
      const bounds = svg.getBoundingClientRect();
      const mx = clientX - bounds.left;
      const my = clientY - bounds.top;
      const wx = WORLD_BOUNDS.x + (mx - PADDING) / scale;
      const wy = WORLD_BOUNDS.y + (my - PADDING) / scale;
      onPanToWorldCenter(wx, wy, animate);
    },
    [onPanToWorldCenter, scale]
  );

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ touchAction: 'none' }}
      className="block bg-[#F8F9FA] rounded border border-[#E5E5E5] cursor-crosshair touch-none select-none"
      onPointerDown={(e) => {
        e.stopPropagation();
        draggingRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic pointer capture error
        }
        handlePointerToWorld(e.clientX, e.clientY, false);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        e.stopPropagation();
        handlePointerToWorld(e.clientX, e.clientY, false);
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        draggingRef.current = false;
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      }}
      onPointerCancel={(e) => {
        draggingRef.current = false;
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      }}
    >
      {/* Phase footprints */}
      {PHASE_BOARDS.map((board) => (
        <rect
          key={board.id}
          x={toMapX(board.worldRect.x)}
          y={toMapY(board.worldRect.y)}
          width={board.worldRect.width * scale}
          height={board.worldRect.height * scale}
          rx={2}
          fill={board.theme.primary}
          opacity={0.9}
        />
      ))}

      {/* Live camera viewport reticle */}
      <rect
        x={rectX}
        y={rectY}
        width={rectW}
        height={rectH}
        fill="#111827"
        fillOpacity={0.1}
        stroke="#111827"
        strokeWidth={1.5}
        rx={1.5}
      />
    </svg>
  );
}

export function Minimap({
  camera,
  viewportSize,
  onPanToWorldCenter,
}: MinimapProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Persistent Interactive Minimap */}
      <aside
        aria-label="Minimapa radar interactivo"
        className="hidden md:block fixed left-5 bottom-5 z-20 bg-white/95 backdrop-blur-sm border border-[#E5E5E5] rounded-lg shadow-[0_8px_24px_rgba(17,24,39,0.1)] p-2 select-none"
      >
        <div className="flex items-center justify-between px-1 pb-1.5 mb-1 border-b border-[#F1F1F1]">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7280]">
            Minimapa
          </span>
          <span className="font-mono tabular-nums text-[10px] text-[#9CA3AF]">
            Montes de Oca
          </span>
        </div>

        <RadarSurface
          width={DESKTOP_MAP_WIDTH}
          height={DESKTOP_MAP_HEIGHT}
          camera={camera}
          viewportSize={viewportSize}
          onPanToWorldCenter={onPanToWorldCenter}
        />
      </aside>

      {/* Mobile Collapsible Radar Toggle + Drawer above the Dock */}
      <div className="md:hidden fixed left-3 bottom-[calc(max(16px,env(safe-area-inset-bottom))+80px)] z-20">
        {!isMobileOpen ? (
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-expanded={false}
            aria-label="Abrir radar minimapa"
            className="min-h-[44px] px-3.5 rounded-full bg-white/95 backdrop-blur-md border border-[#D1D5DB] shadow-[0_8px_24px_rgba(17,24,39,0.12)] flex items-center gap-2 text-xs font-semibold text-[#111827] active:bg-[#E5E7EB]"
          >
            <Radar className="w-4 h-4 text-[#0D2C54]" />
            <span>Mapa</span>
          </button>
        ) : (
          <aside
            aria-label="Radar interactivo del canvas"
            className="bg-white/95 backdrop-blur-md border border-[#D1D5DB] rounded-2xl shadow-[0_12px_32px_rgba(17,24,39,0.16)] p-2.5 select-none"
          >
            <div className="flex items-center justify-between gap-2 px-0.5 pb-1.5 mb-1.5 border-b border-[#ECEEEF]">
              <div className="flex items-center gap-1.5">
                <Radar className="w-3.5 h-3.5 text-[#0D2C54]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4B5563]">
                  Radar
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Cerrar radar"
                className="w-8 h-8 -mr-1 -my-1 rounded-full flex items-center justify-center text-[#4B5563] active:bg-[#F3F4F6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <RadarSurface
              width={MOBILE_MAP_WIDTH}
              height={MOBILE_MAP_HEIGHT}
              camera={camera}
              viewportSize={viewportSize}
              onPanToWorldCenter={onPanToWorldCenter}
            />
          </aside>
        )}
      </div>
    </>
  );
}
