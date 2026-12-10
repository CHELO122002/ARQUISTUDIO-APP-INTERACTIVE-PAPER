import { ArrowUpRight, Cloud, FileText } from 'lucide-react';
import { CanvasNode, GraphicPlate, PhaseBoardData } from '../types/canvas';
import { SketchfabModels3DViewer } from './SketchfabModels3DViewer';

interface PhaseBoardProps {
  board: PhaseBoardData;
  selectedNodeId: string | null;
  onSelectNode: (node: CanvasNode, termId?: string) => void;
  onOpenLightbox: (plates: GraphicPlate[], initialIndex: number, contextTitle: string) => void;
  wasDragging: () => boolean;
}

export function PhaseBoard({
  board,
  selectedNodeId,
  onSelectNode,
  onOpenLightbox,
  wasDragging,
}: PhaseBoardProps) {
  const isIntro = board.id === 'intro-0';
  const isGlossary = board.id === 'glosario-05';
  const isPhase3 = board.id === 'fase-3';

  return (
    <section
      aria-label={board.title}
      style={{
        left: board.worldRect.x,
        top: board.worldRect.y,
        width: board.worldRect.width,
        height: board.worldRect.height,
        backgroundColor: board.theme.primary,
        borderColor: isIntro ? '#27272A' : isGlossary ? '#1E293B' : 'rgba(0, 0, 0, 0.1)',
      }}
      className="absolute rounded-md shadow-[0_14px_36px_rgba(17,24,39,0.14)] border select-none overflow-hidden"
    >
      {/* Board Header */}
      <header
        style={{
          borderColor: isIntro
            ? '#27272A'
            : isGlossary
              ? '#475569'
              : 'rgba(255, 255, 255, 0.15)',
        }}
        className={`${isGlossary ? 'px-6 pt-5 pb-4' : 'px-7 pt-6 pb-4'} border-b flex items-baseline justify-between gap-3`}
      >
        <div className="min-w-0">
          <p
            style={{
              color: board.theme.secondaryTextOnPrimary ?? 'rgba(255,255,255,0.75)',
            }}
            className="font-mono tabular-nums text-xs uppercase tracking-[0.14em] mb-1 truncate"
          >
            {board.phaseNumber} · {board.rangeLabel}
          </p>
          <h2
            className={`font-display font-bold tracking-[0.04em] uppercase text-white ${
              isGlossary ? 'text-[15px] leading-snug' : 'text-xl'
            }`}
          >
            {isIntro || isGlossary
              ? board.title
              : board.title.replace(`${board.phaseNumber}: `, '')}
          </h2>
        </div>
        {!isGlossary && (
          <span
            style={{
              color: board.theme.secondaryTextOnPrimary ?? 'rgba(255,255,255,0.75)',
            }}
            className="font-mono text-xs whitespace-nowrap shrink-0"
          >
            {board.expectedPdf}
          </span>
        )}
      </header>

      {/* Fixed Swiss Architectural Grid of Node Cards */}
      {board.nodes.map((node) => {
        const isSelected = selectedNodeId === node.id;

        if (isPhase3 && node.id === '3.1') {
          return (
            <div
              key={node.id}
              style={{
                left: node.rect.x,
                top: node.rect.y,
                width: node.rect.width,
                height: node.rect.height,
              }}
              className="absolute"
            >
              <SketchfabModels3DViewer boardTitle={node.title} />
            </div>
          );
        }

        const isDrivePending = node.status === 'pending_drive';
        const isPopulated = node.status === 'populated' && Boolean(node.documentContent);
        const glossaryTerms = node.documentContent?.glossaryTerms;

        // Specialized interactive 12-term card for GLOSARIO 0.5
        if (isGlossary && isPopulated && glossaryTerms && glossaryTerms.length > 0) {
          return (
            <div
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label="Abrir Glosario completo con 12 términos clave"
              onClick={(e) => {
                e.stopPropagation();
                if (wasDragging()) return;
                onSelectNode(node);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node);
                }
              }}
              style={{
                left: node.rect.x,
                top: node.rect.y,
                width: node.rect.width,
                height: node.rect.height,
              }}
              className={`group absolute rounded bg-[#FFFFFF] text-left p-4 transition-all duration-150 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isSelected
                  ? 'ring-3 ring-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] -translate-y-0.5'
                  : 'border border-[#1E293B]/20 shadow-[4px_4px_0_rgba(255,255,255,0.16)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_rgba(255,255,255,0.28)]'
              }`}
            >
              {/* Header row */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E5E5]">
                <div className="flex items-baseline gap-2">
                  <span
                    style={{ color: board.theme.primary }}
                    className="font-mono tabular-nums text-2xl font-bold leading-none"
                  >
                    {node.code}
                  </span>
                  <span className="font-display font-bold text-xs uppercase tracking-[0.04em] text-[#111827]">
                    12 Términos
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#334155]">
                  <span>Buscar</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>

              {/* 12 Interactive Term Buttons in 2 Columns */}
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 my-2">
                {glossaryTerms.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (wasDragging()) return;
                      onSelectNode(node, item.id);
                    }}
                    title={item.term}
                    className="text-left px-1.5 py-1 rounded-sm hover:bg-[#F1F5F9] transition-colors flex items-center gap-1.5 min-w-0 cursor-pointer"
                  >
                    <span className="font-mono tabular-nums text-[9px] text-[#64748B] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#111827] truncate">
                      {item.term.replace(/\s*\(.*\)$/, '')}
                    </span>
                  </button>
                ))}
              </div>

              {/* Documentary Footer */}
              <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between gap-2 w-full text-[10px]">
                <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#111827] truncate">
                  <FileText
                    style={{ color: board.theme.primary }}
                    className="w-3 h-3 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{node.statusMessage}</span>
                </span>
                <span className="font-mono tabular-nums shrink-0 text-[#9CA3AF]">
                  {node.id}
                </span>
              </div>
            </div>
          );
        }

        const nodePlates: GraphicPlate[] = [];
        if (node.documentContent) {
          for (const sec of node.documentContent.sections) {
            if (!sec.graphicSlots) continue;
            for (const gs of sec.graphicSlots) {
              if (gs.media) nodePlates.push(...gs.media);
            }
          }
        }

        return (
          <div
            key={node.id}
            role="button"
            tabIndex={0}
            aria-label={`${node.code} · ${node.title}`}
            onClick={(e) => {
              e.stopPropagation();
              if (wasDragging()) return;
              onSelectNode(node);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectNode(node);
              }
            }}
            style={{
              left: node.rect.x,
              top: node.rect.y,
              width: node.rect.width,
              height: node.rect.height,
            }}
            className={`group absolute rounded text-left p-5 transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isIntro || isGlossary ? 'bg-[#FFFFFF]' : 'bg-[#F8F9FA]'
            } ${
              isSelected
                ? 'ring-3 ring-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] -translate-y-0.5'
                : isIntro || isGlossary
                  ? 'border border-[#27272A]/20 shadow-[4px_4px_0_rgba(255,255,255,0.16)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_rgba(255,255,255,0.28)]'
                  : 'border border-black/10 shadow-[4px_4px_0_rgba(255,255,255,0.22)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_rgba(255,255,255,0.34)]'
            }`}
          >
            {/* Card Top Row: Giant Tabular Index + Open Indicator */}
            <div className="flex items-start justify-between gap-3 w-full">
              <span
                style={{ color: board.theme.primary }}
                className="font-mono tabular-nums text-4xl font-bold leading-none tracking-tight"
              >
                {node.code}
              </span>
              <span
                style={{ color: isIntro ? '#52525B' : board.theme.accent }}
                className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider opacity-80 group-hover:opacity-100 transition-opacity"
              >
                <span>{isPopulated ? 'Leer' : 'Abrir'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            {/* Card Title & Subtitle or Populated Highlights */}
            <div className="my-1.5 min-w-0 w-full">
              <h3 className="font-display font-bold text-[15px] leading-snug text-[#111827] mb-1">
                {node.title}
              </h3>
              {isPopulated && node.documentContent ? (
                <ul className="space-y-1 mt-1.5">
                  {node.documentContent.cardHighlights.slice(0, 3).map((item, idx) => (
                    <li
                      key={idx}
                      className="text-[11px] text-[#374151] leading-snug flex items-start gap-1.5"
                    >
                      <span
                        style={{ backgroundColor: board.theme.primary }}
                        className="w-1 h-1 rounded-none mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  {node.subtitle}
                </p>
              )}
            </div>

            {/* Reserved Internal Slots / Linked Graphic Previews */}
            {node.reservedSlots && node.reservedSlots.length > 0 && (
              <div
                className={`grid gap-2 my-1.5 w-full ${
                  node.reservedSlots.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                }`}
              >
                {node.reservedSlots.map((slot) => {
                  if (slot.previewSrc && nodePlates.length > 0) {
                    const startIdx = Math.max(
                      0,
                      nodePlates.findIndex((p) => p.src === slot.previewSrc)
                    );
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (wasDragging()) return;
                          onOpenLightbox(
                            nodePlates,
                            startIdx,
                            `${node.code} · ${node.title}`
                          );
                        }}
                        title={`Abrir visor con zoom: ${slot.label}`}
                        className="border border-[#D1D5DB] hover:border-[#111827] bg-white px-2 py-1.5 rounded-sm flex items-center gap-2 min-h-[44px] transition-colors cursor-pointer text-left"
                      >
                        <img
                          src={slot.previewSrc}
                          alt={slot.label}
                          loading="lazy"
                          className="w-11 h-7 object-contain rounded-[2px] bg-[#ECEEEF] border border-[#E5E5E5] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="block font-display font-bold text-[10.5px] leading-tight text-[#111827] truncate">
                            {slot.label}
                          </span>
                          <span
                            style={{ color: board.theme.primary }}
                            className="block text-[9.5px] font-mono leading-tight mt-0.5 truncate"
                          >
                            {slot.placeholder}
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={slot.id}
                      className="border border-dashed border-[#CBD5E1] bg-white px-2.5 py-1.5 rounded-sm flex flex-col justify-between min-h-[44px]"
                    >
                      <span className="font-display font-bold text-[11px] leading-tight text-[#111827] truncate">
                        {slot.label}
                      </span>
                      <span className="text-[10px] text-[#6B7280] leading-tight mt-0.5 truncate">
                        {slot.placeholder}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Document State Footer */}
            <div className="pt-2.5 border-t border-[#E5E5E5] flex flex-col gap-1 w-full text-[11px] text-[#52525B]">
              {isDrivePending && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#18181B]">
                  Esperando sincronización con Google Drive
                </span>
              )}
              <div className="flex items-center justify-between gap-2 w-full text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5 truncate">
                  {isDrivePending ? (
                    <Cloud className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <FileText
                      style={{ color: isPopulated ? board.theme.primary : undefined }}
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`truncate ${
                      isPopulated ? 'font-mono text-[10px] font-semibold text-[#111827]' : ''
                    }`}
                  >
                    {node.statusMessage}
                  </span>
                </span>
                <span className="font-mono tabular-nums shrink-0 text-[#9CA3AF]">
                  {node.id}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Phase 3 Diagonal Pending Construction Banner */}
      {board.bannerText && (
        <div
          aria-label={board.bannerText}
          className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 -rotate-12 w-[114%] bg-[#F8F9FA] border-y-2 border-[#111827] py-3.5 px-6 shadow-[0_10px_24px_rgba(17,24,39,0.22)] flex items-center justify-center"
        >
          <span className="font-display font-extrabold text-sm tracking-[0.14em] uppercase text-[#111827] whitespace-nowrap">
            {board.bannerText}
          </span>
        </div>
      )}
    </section>
  );
}
