import {
  Box,
  ExternalLink,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCw,
  Table2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type React from 'react';
import { createPortal } from 'react-dom';
import {
  COMPARATIVE_TRANSECT_CODES,
  ModelScenarioId,
  OFFICIAL_TRANSECT_SPECS,
  PUBLIC_SPACE_PALETTE,
  SKETCHFAB_3D_MODELS,
  TRANSECT_COLOR_STRIP_CODES,
} from '../data/transect3dCatalog';

interface SketchfabModels3DViewerProps {
  boardTitle?: string;
}

export function SketchfabModels3DViewer({
  boardTitle = '01. Modelos 3D Interactivos · Montes de Oca',
}: SketchfabModels3DViewerProps) {
  const [activeModelId, setActiveModelId] = useState<ModelScenarioId>('estado-existente');
  const [iframeReady, setIframeReady] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [showLegend, setShowLegend] = useState(false);
  const [showTableModal, setShowTableModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeModel = useMemo(
    () => SKETCHFAB_3D_MODELS.find((m) => m.id === activeModelId) ?? SKETCHFAB_3D_MODELS[0],
    [activeModelId]
  );

  useEffect(() => {
    setIframeReady(false);
  }, [activeModelId, reloadNonce]);

  useEffect(() => {
    if (!isFullscreen && !showTableModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showTableModal) setShowTableModal(false);
        else if (isFullscreen) setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen, showTableModal]);

  const stopCanvasPropagation = {
    onPointerDown: (e: React.PointerEvent) => e.stopPropagation(),
    onPointerMove: (e: React.PointerEvent) => e.stopPropagation(),
    onPointerUp: (e: React.PointerEvent) => e.stopPropagation(),
    onPointerCancel: (e: React.PointerEvent) => e.stopPropagation(),
    onTouchStart: (e: React.TouchEvent) => e.stopPropagation(),
    onTouchMove: (e: React.TouchEvent) => e.stopPropagation(),
    onTouchEnd: (e: React.TouchEvent) => e.stopPropagation(),
    onWheel: (e: React.WheelEvent) => e.stopPropagation(),
    onClick: (e: React.MouseEvent) => e.stopPropagation(),
  };

  const renderViewerChrome = (fullscreenMode: boolean) => (
    <div
      {...stopCanvasPropagation}
      className={
        fullscreenMode
          ? 'fixed inset-0 z-50 bg-[#FFFFFF] flex flex-col select-none'
          : 'w-full h-full bg-[#FFFFFF] rounded border border-black/15 flex flex-col overflow-hidden shadow-[4px_4px_0_rgba(255,255,255,0.22)] select-none'
      }
    >
      {/* Top Editorial Header */}
      <div className="bg-[#FFFFFF] border-b border-[#E5E7EB] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#D94E28] leading-none shrink-0">
            01
          </span>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base uppercase tracking-[0.04em] text-[#111827] truncate">
              {boardTitle.replace(/^01\.\s*/, '')}
            </h3>
            <p className="font-mono text-[11px] text-[#6B7280] truncate">
              {activeModel.sourceTitle} · Visor 3D Sketchfab interactivo
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowTableModal(true)}
            className="min-h-[36px] px-3 py-1.5 rounded-sm border border-[#D1D5DB] bg-[#F8F9FA] hover:bg-[#111827] hover:text-white hover:border-[#111827] text-[#111827] font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Table2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Tabla T4–T6</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLegend((prev) => !prev)}
            aria-pressed={showLegend}
            className={`min-h-[36px] px-3 py-1.5 rounded-sm border font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              showLegend
                ? 'bg-[#111827] text-white border-[#111827]'
                : 'bg-[#F8F9FA] text-[#111827] border-[#D1D5DB] hover:border-[#111827]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Leyenda</span>
          </button>

          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title="Recargar vista del modelo 3D"
            className="min-h-[36px] px-3 py-1.5 rounded-sm border border-[#D1D5DB] bg-[#F8F9FA] hover:bg-[#111827] hover:text-white hover:border-[#111827] text-[#111827] font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Reiniciar</span>
          </button>

          <a
            href={activeModel.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] px-3 py-1.5 rounded-sm border border-[#D1D5DB] bg-[#F8F9FA] hover:border-[#D94E28] hover:text-[#D94E28] text-[#111827] font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            title={`Abrir ${activeModel.label} en Sketchfab`}
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">Sketchfab</span>
          </a>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={fullscreenMode ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="min-h-[36px] px-3 py-1.5 rounded-sm border border-[#111827] bg-[#111827] text-white hover:bg-[#D94E28] hover:border-[#D94E28] font-mono text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {fullscreenMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Cerrar</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Pantalla Completa</span>
                <span className="sm:hidden">Ampliar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3-Tab Model Switcher + Color por Transecto Strip */}
      <div className="bg-[#F8F9FA] border-b border-[#E5E7EB] px-4 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div
          role="tablist"
          aria-label="Modelos 3D Sketchfab de Montes de Oca"
          className="inline-flex flex-wrap items-center gap-1.5"
        >
          {SKETCHFAB_3D_MODELS.map((model) => {
            const isActive = model.id === activeModelId;
            return (
              <button
                key={model.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveModelId(model.id)}
                className={`min-h-[34px] px-3.5 py-1 rounded-sm border font-mono text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#D94E28] text-white border-[#D94E28] shadow-[2px_2px_0_rgba(17,24,39,0.16)]'
                    : 'bg-white text-[#111827] border-[#D1D5DB] hover:border-[#111827]'
                }`}
              >
                <Box className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{model.label}</span>
              </button>
            );
          })}
        </div>

        {/* Color por Transecto Reference Strip */}
        <div
          className="hidden lg:flex items-center gap-1.5"
          aria-label="Color por Transecto (T3 a TE)"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280] mr-1">
            Color por Transecto:
          </span>
          {TRANSECT_COLOR_STRIP_CODES.map((code) => {
            const spec = OFFICIAL_TRANSECT_SPECS[code];
            return (
              <span
                key={code}
                title={spec.name}
                style={{
                  backgroundColor: spec.color,
                  color: spec.textColor,
                }}
                className="px-2 py-0.5 rounded-none border border-black/15 font-mono text-[11px] font-bold leading-tight"
              >
                {code}
              </span>
            );
          })}
        </div>
      </div>

      {/* Isolated Sketchfab Viewport */}
      <div className="relative flex-1 min-h-[360px] bg-[#F4F5F7] overflow-hidden touch-none">
        <iframe
          key={`${activeModel.id}-${reloadNonce}`}
          src={activeModel.embedUrl}
          title={`${activeModel.label} — ${activeModel.sourceTitle}`}
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
          onLoad={() => setIframeReady(true)}
          className="w-full h-full border-0 block touch-none"
        />

        {/* Progressive Loading Indicator */}
        {!iframeReady && (
          <div
            aria-live="polite"
            className="absolute inset-0 z-10 bg-[#F4F5F7] flex flex-col items-center justify-center p-6 pointer-events-none"
          >
            <div className="bg-white border border-[#111827] rounded-sm px-6 py-5 shadow-[4px_4px_0_rgba(17,24,39,0.16)] flex flex-col items-center gap-3 max-w-sm text-center">
              <Loader2 className="w-6 h-6 text-[#D94E28] animate-spin" aria-hidden="true" />
              <div>
                <p className="font-display font-bold text-xs uppercase tracking-[0.08em] text-[#111827]">
                  Cargando {activeModel.label}
                </p>
                <p className="font-mono text-[11px] text-[#6B7280] mt-1">
                  {activeModel.description}
                </p>
              </div>
              <div className="w-full h-1 bg-[#E5E7EB] overflow-hidden rounded-none">
                <div className="h-full w-2/3 bg-[#D94E28]" />
              </div>
            </div>
          </div>
        )}

        {/* Collapsible Legend Drawer */}
        {showLegend && (
          <aside
            aria-label="Leyenda de transectos"
            className="absolute left-3 top-3 z-20 w-[256px] max-h-[calc(100%-24px)] overflow-y-auto bg-white border border-[#111827] rounded-sm p-3.5 shadow-[4px_4px_0_rgba(17,24,39,0.18)]"
          >
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#E5E7EB]">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-[#111827]">
                Paleta Oficial Transectos
              </span>
              <button
                type="button"
                onClick={() => setShowLegend(false)}
                aria-label="Cerrar leyenda"
                className="p-1 text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <ul className="space-y-1.5 text-[11px]">
              {(['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'TA', 'TE'] as const).map((code) => {
                const spec = OFFICIAL_TRANSECT_SPECS[code];
                return (
                  <li key={code} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        style={{ backgroundColor: spec.color }}
                        className="w-3 h-3 rounded-none border border-black/25 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-[#111827] truncate">{spec.name}</span>
                    </span>
                    <span className="font-mono text-[9.5px] text-[#6B7280] shrink-0">
                      {spec.color}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-2.5 pt-2 border-t border-[#E5E7EB]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280] mb-1.5">
                Espacio Público
              </p>
              <div className="space-y-1 text-[11px]">
                {PUBLIC_SPACE_PALETTE.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        style={{ backgroundColor: item.color }}
                        className="w-3 h-3 rounded-none border border-black/20 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[#374151] truncate">{item.label}</span>
                    </span>
                    <span className="font-mono text-[9.5px] text-[#6B7280] shrink-0">
                      {item.color}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );

  // Comparative Table T4-T6 Modal (rendered via Portal)
  const comparativeModal = showTableModal
    ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tabla Comparativa Normativa T4 – T6"
          onClick={() => setShowTableModal(false)}
          onPointerDown={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[70] bg-black/45 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-[#111827] rounded-sm w-full max-w-2xl max-h-[85dvh] overflow-y-auto shadow-[8px_8px_0_#111827]"
          >
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between gap-3 bg-[#F8F9FA]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D94E28] font-bold">
                  FASE 3 · PARÁMETROS NORMATIVOS MODELADOS
                </p>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#111827]">
                  Tabla Comparativa de Transectos T4 – T6
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTableModal(false)}
                aria-label="Cerrar tabla comparativa"
                className="min-w-[40px] min-h-[40px] rounded-sm border border-[#D1D5DB] bg-white hover:bg-[#111827] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b-2 border-[#111827]">
                    <th className="py-2 pr-3 font-mono text-[11px] uppercase text-[#6B7280]">
                      Parámetro
                    </th>
                    {COMPARATIVE_TRANSECT_CODES.map((code) => {
                      const spec = OFFICIAL_TRANSECT_SPECS[code];
                      return (
                        <th key={code} className="py-2 px-2.5 font-display font-bold text-[#111827]">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              style={{ backgroundColor: spec.color }}
                              className="w-3 h-3 rounded-none border border-black/25 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{spec.name}</span>
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Manzanas máx.
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].manzanaMax}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Lote mínimo
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].loteMin}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Cobertura máx.
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono font-bold text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].coberturaMax}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Frente mínimo
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].frenteMin}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Retiro frontal
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].retiroFrontal}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Parqueo / Tapias
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 text-[#111827]">
                        {OFFICIAL_TRANSECT_SPECS[c].tapiasYEstacionamiento}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#374151]">
                      Alturas modeladas
                    </td>
                    {COMPARATIVE_TRANSECT_CODES.map((c) => (
                      <td key={c} className="py-2.5 px-2.5 font-mono font-semibold text-[#D94E28]">
                        {OFFICIAL_TRANSECT_SPECS[c].alturasModeladas}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                <span>
                  Paleta de referencia: T1–T6, TA Amortiguación, TE Equipamiento y Espacio Público.
                </span>
                <span className="font-mono">[VISOR 3D SKETCHFAB · T4–T6]</span>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      {!isFullscreen && renderViewerChrome(false)}
      {isFullscreen && createPortal(renderViewerChrome(true), document.body)}
      {comparativeModal}
    </>
  );
}
