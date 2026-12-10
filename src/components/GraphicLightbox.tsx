import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { GraphicPlate } from '../types/canvas';

interface GraphicLightboxProps {
  plates: GraphicPlate[];
  initialIndex: number;
  contextTitle: string;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function GraphicLightbox({
  plates,
  initialIndex,
  contextTitle,
  onClose,
}: GraphicLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(() =>
    clamp(initialIndex, 0, Math.max(0, plates.length - 1))
  );
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragOriginRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const touchPanRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const activePlate = plates[activeIndex];

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    setActiveIndex(clamp(initialIndex, 0, Math.max(0, plates.length - 1)));
    resetTransform();
  }, [initialIndex, plates, resetTransform]);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (plates.length === 0) return;
      const wrapped = (nextIndex + plates.length) % plates.length;
      setActiveIndex(wrapped);
      resetTransform();
    },
    [plates.length, resetTransform]
  );

  const applyZoom = useCallback((nextZoom: number) => {
    const clamped = Number(clamp(nextZoom, MIN_ZOOM, MAX_ZOOM).toFixed(2));
    setZoom(clamped);
    if (clamped <= 1) {
      setPan({ x: 0, y: 0 });
    }
  }, []);

  // Keyboard navigation & zoom inside Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToIndex(activeIndex + 1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToIndex(activeIndex - 1);
        return;
      }
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyZoom(zoom * 1.35);
        return;
      }
      if (e.key === '-') {
        e.preventDefault();
        applyZoom(zoom / 1.35);
        return;
      }
      if (e.key === '0') {
        e.preventDefault();
        resetTransform();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [activeIndex, applyZoom, goToIndex, onClose, resetTransform, zoom]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    applyZoom(zoom * factor);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.x;
    const dy = e.clientY - dragOriginRef.current.y;
    setPan({
      x: dragOriginRef.current.panX + dx,
      y: dragOriginRef.current.panY + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        dist: getTouchDistance(e.touches),
        zoom,
      };
      touchPanRef.current = null;
      return;
    }

    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        if (zoom > 1.2) {
          resetTransform();
        } else {
          applyZoom(2.5);
        }
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (zoom > 1) {
        touchPanRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          panX: pan.x,
          panY: pan.y,
        };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = getTouchDistance(e.touches);
      const ratio = dist / Math.max(1, pinchStartRef.current.dist);
      applyZoom(pinchStartRef.current.zoom * ratio);
      return;
    }

    if (e.touches.length === 1 && touchPanRef.current && zoom > 1) {
      const dx = e.touches[0].clientX - touchPanRef.current.x;
      const dy = e.touches[0].clientY - touchPanRef.current.y;
      setPan({
        x: touchPanRef.current.panX + dx,
        y: touchPanRef.current.panY + dy,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStartRef.current = null;
    }
    if (e.touches.length === 0) {
      touchPanRef.current = null;
    }
  };

  if (!activePlate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visor de lámina: ${activePlate.title}`}
      className="fixed inset-0 z-50 bg-[#0B0F17]/95 backdrop-blur-sm flex flex-col text-white select-none"
    >
      {/* Top Editorial & Traceability Header */}
      <header className="px-4 md:px-6 py-3 border-b border-white/15 flex items-center justify-between gap-3 bg-[#0B0F17]/90">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/70">
            <span
              className={`font-semibold uppercase tracking-wider ${
                activePlate.code.startsWith('H') ? 'text-[#93C5FD]' : 'text-[#86EFAC]'
              }`}
            >
              {activePlate.code.startsWith('H')
                ? '[DOCUMENTO · REVISTA DE HALLAZGOS]'
                : '[DOCUMENTO · ENTREGA 3]'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activePlate.code}</span>
            <span aria-hidden="true">·</span>
            <span>{activePlate.pageRef}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-white/90">
              {activeIndex + 1} / {plates.length}
            </span>
          </div>
          <h2 className="font-display font-bold text-sm md:text-base text-white truncate mt-0.5">
            {activePlate.title}
          </h2>
          <p className="text-[11px] text-white/60 truncate hidden sm:block">
            {contextTitle} · {activePlate.sourceFile}
          </p>
        </div>

        {/* Desktop & Mobile Zoom Toolbar */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => applyZoom(zoom / 1.35)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Alejar lámina"
            className="min-w-[40px] min-h-[40px] rounded-md border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-35 flex items-center justify-center cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="font-mono text-xs tabular-nums w-12 text-center text-white/85 hidden sm:inline-block">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => applyZoom(zoom * 1.35)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Acercar lámina"
            className="min-w-[40px] min-h-[40px] rounded-md border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-35 flex items-center justify-center cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => (zoom > 1.2 ? resetTransform() : applyZoom(2.5))}
            aria-label={zoom > 1.2 ? 'Restablecer vista 100%' : 'Activar lupa 250%'}
            title={zoom > 1.2 ? 'Ajustar a pantalla' : 'Lupa 2.5×'}
            className={`min-h-[40px] px-2.5 rounded-md border text-xs font-mono hidden md:inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              zoom > 1.2
                ? 'border-[#86EFAC] bg-[#3D7A5D] text-white'
                : 'border-white/20 bg-white/5 hover:bg-white/15 text-white/85'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{zoom > 1.2 ? '1:1' : 'Lupa'}</span>
          </button>

          <button
            type="button"
            onClick={resetTransform}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Restablecer zoom"
            className="min-w-[40px] min-h-[40px] rounded-md border border-white/20 bg-white/5 hover:bg-white/15 disabled:opacity-35 flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar visor de lámina"
            className="min-w-[44px] min-h-[44px] ml-1 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Uncropped Interactive Zoom Stage */}
      <div
        ref={stageRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={() => (zoom > 1.2 ? resetTransform() : applyZoom(2.5))}
        style={{ touchAction: 'none' }}
        className={`relative flex-1 overflow-hidden flex items-center justify-center p-3 md:p-6 ${
          zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        {plates.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToIndex(activeIndex - 1);
            }}
            aria-label="Lámina anterior"
            className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/60 border border-white/25 hover:bg-black/85 flex items-center justify-center text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={activePlate.src}
          alt={`${activePlate.title} (${activePlate.pageRef})`}
          draggable={false}
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transition: isDragging || pinchStartRef.current ? 'none' : 'transform 160ms ease-out',
          }}
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-sm shadow-[0_20px_60px_rgba(0,0,0,0.65)] bg-[#F3F4F6]"
        />

        {plates.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToIndex(activeIndex + 1);
            }}
            aria-label="Lámina siguiente"
            className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-black/60 border border-white/25 hover:bg-black/85 flex items-center justify-center text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption & Thumbnail Strip */}
      <footer className="px-4 md:px-6 py-2.5 border-t border-white/15 bg-[#0B0F17]/95 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 text-[11px] text-white/75">
          <span className="truncate">
            {activePlate.caption ??
              'Lámina íntegra sin recorte — use rueda, lupa o gesto de pinza para inspeccionar cotas y leyendas.'}
          </span>
          <span className="font-mono text-[10px] text-white/55 shrink-0 hidden sm:inline">
            Rueda / Pinza: Zoom · Doble clic/toque: 2.5× · Flechas: Navegar
          </span>
        </div>

        {plates.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 editorial-scroll">
            {plates.map((plate, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  title={`${plate.code} · ${plate.title} (${plate.pageRef})`}
                  className={`shrink-0 rounded-sm overflow-hidden border transition-all cursor-pointer flex flex-col items-start bg-white/5 ${
                    isCurrent
                      ? 'border-[#86EFAC] ring-2 ring-[#86EFAC]/60 opacity-100'
                      : 'border-white/20 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={plate.src}
                    alt={plate.title}
                    loading="lazy"
                    className="w-20 h-11 object-contain bg-[#EAEAEA]"
                  />
                  <span className="px-1.5 py-0.5 text-[9px] font-mono text-white/90 truncate w-20 text-left">
                    {plate.pageRef}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </footer>
    </div>
  );
}
