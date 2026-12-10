import { ChevronLeft, ChevronRight, Cloud, FileText, Layers, Search, X, ZoomIn } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type React from 'react';
import { CanvasNode, GlossaryCategory, GraphicPlate, PhaseBoardData } from '../types/canvas';

interface DetailPanelProps {
  node: CanvasNode | null;
  board: PhaseBoardData | null;
  selectedGlossaryTermId: string | null;
  isMobile: boolean;
  onClose: () => void;
  onNavigateNode: (node: CanvasNode) => void;
  onClearGlossaryTerm: () => void;
  onOpenLightbox: (plates: GraphicPlate[], initialIndex: number, contextTitle: string) => void;
}

const GLOSSARY_CATEGORIES: Array<'Todos' | GlossaryCategory> = [
  'Todos',
  'Enfoque FBC',
  'Implantación y Forma',
  'Fachada e Interfaz',
];

export function DetailPanel({
  node,
  board,
  selectedGlossaryTermId,
  isMobile,
  onClose,
  onNavigateNode,
  onClearGlossaryTerm,
  onOpenLightbox,
}: DetailPanelProps) {
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<'Todos' | GlossaryCategory>('Todos');
  const dragStartYRef = useRef<number | null>(null);
  const termRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    setGlossaryQuery('');
    setGlossaryCategory('Todos');
  }, [node?.id]);

  useEffect(() => {
    if (selectedGlossaryTermId) {
      setGlossaryQuery('');
      setGlossaryCategory('Todos');
      const target = termRefs.current[selectedGlossaryTermId];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedGlossaryTermId]);

  const glossaryTerms = node?.documentContent?.glossaryTerms ?? null;

  const allNodePlates = useMemo(() => {
    if (!node?.documentContent) return [];
    const list: GraphicPlate[] = [];
    for (const sec of node.documentContent.sections) {
      if (!sec.graphicSlots) continue;
      for (const slot of sec.graphicSlots) {
        if (slot.media) {
          list.push(...slot.media);
        }
      }
    }
    return list;
  }, [node]);

  const filteredGlossaryTerms = useMemo(() => {
    if (!glossaryTerms) return [];
    const q = glossaryQuery.trim().toLowerCase();
    return glossaryTerms.filter((item) => {
      const matchesCategory =
        glossaryCategory === 'Todos' || item.category === glossaryCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [glossaryCategory, glossaryQuery, glossaryTerms]);

  if (!node || !board) return null;

  const nodeIndex = board.nodes.findIndex((n) => n.id === node.id);
  const prevNode = nodeIndex > 0 ? board.nodes[nodeIndex - 1] : null;
  const nextNode =
    nodeIndex >= 0 && nodeIndex < board.nodes.length - 1
      ? board.nodes[nodeIndex + 1]
      : null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    dragStartYRef.current = e.touches[0].clientY;
    setDragOffsetY(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const delta = e.touches[0].clientY - dragStartYRef.current;
    if (delta > 0) {
      setDragOffsetY(delta);
    }
  };

  const handleTouchEnd = () => {
    if (dragOffsetY > 90) {
      setDragOffsetY(0);
      dragStartYRef.current = null;
      onClose();
      return;
    }
    setDragOffsetY(0);
    dragStartYRef.current = null;
  };

  const isDrivePending = node.status === 'pending_drive';
  const isPopulated = node.status === 'populated' && Boolean(node.documentContent);

  const panelBody = (
    <div className="flex flex-col h-full">
      {/* Editorial Header */}
      <div className="px-6 pt-5 pb-4 border-b border-[#E5E5E5] flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] mb-1.5">
            <span
              style={{ color: board.theme.primary }}
              className="font-bold uppercase tracking-wider"
            >
              {board.phaseNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Nodo {node.code}</span>
            {node.documentContent && (
              <>
                <span aria-hidden="true">·</span>
                <span>{node.documentContent.pageRef}</span>
              </>
            )}
          </div>
          <h2 className="font-display font-bold text-lg md:text-xl text-[#111827] leading-snug">
            {node.title}
          </h2>
          <p className="text-sm text-[#4B5563] mt-1">{node.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar panel de detalle"
          className="min-w-[44px] min-h-[44px] rounded-lg border border-[#E5E5E5] flex items-center justify-center text-[#111827] hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111827]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto editorial-scroll px-6 py-5 space-y-5">
        {/* Technical Metadata Grid */}
        <dl className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] text-sm">
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className="text-xs font-mono uppercase tracking-wider text-[#6B7280]">
              Fuente oficial
            </dt>
            <dd className="font-medium text-[#111827] text-right">
              {node.documentContent?.sourceFile ?? node.expectedSource}
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className="text-xs font-mono uppercase tracking-wider text-[#6B7280]">
              Estado
            </dt>
            <dd
              style={{ color: board.theme.primary }}
              className="font-semibold text-right"
            >
              {isPopulated && node.documentContent
                ? `${node.documentContent.provenanceTag} · ${node.documentContent.pageRef}`
                : node.status === 'pending_skp'
                  ? 'En construcción (SKP)'
                  : isDrivePending
                    ? 'Esperando sincronización con Google Drive'
                    : 'Fase 0 — Contenedor vacío'}
            </dd>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <dt className="text-xs font-mono uppercase tracking-wider text-[#6B7280]">
              Índice estructural
            </dt>
            <dd className="font-mono tabular-nums text-[#111827]">
              {glossaryTerms ? `${node.id} · ${glossaryTerms.length} términos` : node.id}
            </dd>
          </div>
        </dl>

        {/* Glossary Interactive Search + Filter + 12 Verbatim Terms */}
        {isPopulated && glossaryTerms ? (
          <div className="space-y-4">
            {/* Instant Keyword Search */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => {
                  setGlossaryQuery(e.target.value);
                  if (selectedGlossaryTermId) onClearGlossaryTerm();
                }}
                placeholder="Buscar término o palabra clave..."
                aria-label="Buscar término en el glosario"
                className="w-full min-h-[44px] pl-9 pr-9 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:outline-2 focus:outline-[#334155]"
              />
              {glossaryQuery && (
                <button
                  type="button"
                  onClick={() => setGlossaryQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Quick Filter Buttons */}
            <div
              role="group"
              aria-label="Filtrar términos por categoría"
              className="flex flex-wrap gap-1.5"
            >
              {GLOSSARY_CATEGORIES.map((category) => {
                const isActive = glossaryCategory === category;
                const count =
                  category === 'Todos'
                    ? glossaryTerms.length
                    : glossaryTerms.filter((t) => t.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setGlossaryCategory(category);
                      if (selectedGlossaryTermId) onClearGlossaryTerm();
                    }}
                    className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#334155] text-white'
                        : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>
                Mostrando {filteredGlossaryTerms.length} de {glossaryTerms.length} términos
              </span>
              {selectedGlossaryTermId && (
                <button
                  type="button"
                  onClick={onClearGlossaryTerm}
                  className="text-[#334155] underline cursor-pointer"
                >
                  Quitar selección
                </button>
              )}
            </div>

            {/* Glossary Term List */}
            {filteredGlossaryTerms.length === 0 ? (
              <div className="border border-dashed border-[#CBD5E1] rounded-md p-5 text-center text-sm text-[#4B5563]">
                No se encontraron términos que coincidan con "{glossaryQuery}".
              </div>
            ) : (
              <div className="space-y-3">
                {filteredGlossaryTerms.map((item) => {
                  const isFocusedTerm = selectedGlossaryTermId === item.id;
                  return (
                    <article
                      key={item.id}
                      ref={(el) => {
                        termRefs.current[item.id] = el;
                      }}
                      className={`rounded-md border p-4 transition-colors ${
                        isFocusedTerm
                          ? 'bg-[#F8FAFC] border-[#334155] ring-1 ring-[#334155]'
                          : 'bg-white border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#64748B] mb-1">
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>GLOSARIO.pdf ({item.pageRef})</span>
                      </div>
                      <h3 className="font-display font-bold text-sm text-[#111827] leading-snug mb-1.5">
                        {item.term}
                      </h3>
                      <p className="text-sm text-[#1F2937] leading-relaxed">
                        {item.definition}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : isPopulated && node.documentContent ? (
          /* Standard Populated Documentary Sections (e.g. INTRO 0.0 y FASE 2) */
          <div className="space-y-6">
            {node.documentContent.sections.map((section) => (
              <section
                key={section.id}
                className="pb-5 border-b border-[#E5E5E5] last:border-b-0 last:pb-0 space-y-3"
              >
                <div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-[0.04em] text-[#111827]">
                    {section.title}
                  </h3>
                  {section.meta && (
                    <p className="font-mono text-[11px] text-[#6B7280] mt-0.5">
                      {section.meta}
                    </p>
                  )}
                </div>

                {section.paragraphs?.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm text-[#1F2937] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-sm text-[#1F2937] leading-relaxed pl-4 relative"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: board.theme.primary }}
                          className="absolute left-0 top-2 w-1.5 h-1.5"
                        />
                        {bullet.lead ? (
                          <>
                            <strong className="font-semibold text-[#111827]">
                              {bullet.lead}:{' '}
                            </strong>
                            <span>{bullet.text}</span>
                          </>
                        ) : (
                          <span>{bullet.text}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                {section.tables && section.tables.length > 0 && (
                  <div className="space-y-3 pt-1">
                    {section.tables.map((table, tIdx) => (
                      <div
                        key={tIdx}
                        className="border border-[#E5E5E5] rounded-sm overflow-hidden bg-white"
                      >
                        {table.title && (
                          <div className="px-3 py-2 bg-[#F8F9FA] border-b border-[#E5E5E5] text-[11px] font-mono font-semibold uppercase tracking-wider text-[#374151]">
                            {table.title}
                          </div>
                        )}
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-[#F8FAFC] border-b border-[#E5E5E5]">
                                {table.headers.map((header, hIdx) => (
                                  <th
                                    key={hIdx}
                                    scope="col"
                                    className="px-2.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#4B5563] font-semibold whitespace-nowrap"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                              {table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="align-top hover:bg-[#F8FAFC]/70">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-2.5 py-2 leading-snug ${
                                        cIdx === 0
                                          ? 'font-semibold text-[#111827]'
                                          : 'text-[#374151]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.graphicSlots && section.graphicSlots.length > 0 && (
                  <div className="space-y-3 pt-1">
                    {section.graphicSlots.map((slot) => {
                      const hasMedia = Boolean(slot.media && slot.media.length > 0);
                      if (!hasMedia) {
                        return (
                          <div
                            key={slot.id}
                            className="border border-dashed border-[#CBD5E1] bg-[#F8FAFC] rounded-sm px-3.5 py-3"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#334155]">
                                {slot.code} · {slot.pageRef}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                                Reservado · Parte 2 (Gráfica)
                              </span>
                            </div>
                            <p className="font-display font-semibold text-xs text-[#111827]">
                              {slot.label}
                            </p>
                            <p className="text-[11px] text-[#4B5563] leading-snug mt-0.5">
                              {slot.description}
                            </p>
                          </div>
                        );
                      }

                      const mediaList = slot.media!;
                      return (
                        <div
                          key={slot.id}
                          className="border border-[#D1D5DB] bg-[#F8FAFC] rounded-sm p-3 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{ color: board.theme.primary }}
                              className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                            >
                              {slot.code} · {node.documentContent?.provenanceTag ?? '[DOCUMENTO]'} · {slot.pageRef}
                            </span>
                            <span className="font-mono text-[10px] tabular-nums text-[#6B7280] shrink-0">
                              {mediaList.length} {mediaList.length === 1 ? 'lámina' : 'láminas'}
                            </span>
                          </div>
                          <div>
                            <p className="font-display font-semibold text-xs text-[#111827]">
                              {slot.label}
                            </p>
                            <p className="text-[11px] text-[#4B5563] leading-snug mt-0.5">
                              {slot.description}
                            </p>
                          </div>

                          <div
                            className={`grid gap-2 ${
                              mediaList.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                            }`}
                          >
                            {mediaList.map((plate) => {
                              const plateIndex = allNodePlates.findIndex((p) => p.id === plate.id);
                              return (
                                <button
                                  key={plate.id}
                                  type="button"
                                  onClick={() =>
                                    onOpenLightbox(
                                      allNodePlates.length > 0 ? allNodePlates : mediaList,
                                      plateIndex >= 0 ? plateIndex : 0,
                                      `${node.code} · ${node.title}`
                                    )
                                  }
                                  className="group text-left border border-[#E5E5E5] bg-white rounded-sm overflow-hidden hover:border-[#111827] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111827]"
                                >
                                  <div className="relative aspect-video bg-[#ECEEEF] overflow-hidden">
                                    <img
                                      src={plate.src}
                                      alt={`${plate.title} (${plate.pageRef})`}
                                      loading="lazy"
                                      className="w-full h-full object-contain"
                                    />
                                    <span className="absolute right-1.5 bottom-1.5 px-1.5 py-0.5 rounded-sm bg-[#111827]/80 text-white text-[10px] font-mono inline-flex items-center gap-1 opacity-90 group-hover:opacity-100">
                                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                                      <span>Ampliar</span>
                                    </span>
                                  </div>
                                  <div className="px-2.5 py-1.5 border-t border-[#F1F5F9]">
                                    <p className="font-mono text-[10px] text-[#6B7280] tabular-nums">
                                      {plate.pageRef}
                                    </p>
                                    <p className="text-[11px] font-medium text-[#111827] leading-snug line-clamp-2">
                                      {plate.title}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            ))}
          </div>
        ) : (
          /* Empty Container Box (Pending phases) */
          <div
            style={{
              backgroundColor: board.theme.softBg,
              borderColor: isDrivePending ? '#CBD5E1' : board.theme.border,
            }}
            className="border border-dashed rounded-md p-5"
          >
            <div className="flex items-start gap-3">
              {isDrivePending ? (
                <Cloud
                  style={{ color: board.theme.primary }}
                  className="w-5 h-5 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <FileText
                  style={{ color: board.theme.primary }}
                  className="w-5 h-5 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-display font-bold text-xs uppercase tracking-[0.08em] text-[#111827] mb-1.5">
                  {node.statusMessage}
                </p>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {node.status === 'pending_skp'
                    ? 'Espacio reservado para la futura vinculación de vistas o exploración espacial del modelo SketchUp (.skp). Sin geometría simulada en Fase 0.'
                    : isDrivePending
                      ? 'Contenedor base en espera de sincronización con Google Drive. No contiene textos ni contenido normativo inventado.'
                      : `Este bloque estructural recibirá exclusivamente datos verificados, tablas, cotas y láminas provenientes de ${node.expectedSource} cuando se ejecute su carga documental.`}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Sub-slot Reservations / Linked Graphic Indices */}
        {node.reservedSlots && node.reservedSlots.length > 0 && (
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B7280] mb-3">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {allNodePlates.length > 0
                  ? `Láminas gráficas vinculadas (${allNodePlates.length})`
                  : 'Sub-contenedores preparados'}
              </span>
            </div>
            <div className="space-y-2">
              {node.reservedSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="border border-[#E5E5E5] bg-[#F8F9FA] rounded px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {slot.previewSrc && (
                      <img
                        src={slot.previewSrc}
                        alt={slot.label}
                        loading="lazy"
                        className="w-12 h-7 object-contain rounded-[2px] border border-[#D1D5DB] bg-[#EAEAEA] shrink-0"
                      />
                    )}
                    <span className="font-display font-semibold text-xs text-[#111827] truncate">
                      {slot.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#6B7280] shrink-0">
                    {slot.placeholder}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sequential Navigation inside Phase */}
      <div className="px-6 py-3.5 border-t border-[#E5E5E5] bg-[#F8F9FA] flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={!prevNode}
          onClick={() => prevNode && onNavigateNode(prevNode)}
          className="min-h-[48px] px-3.5 rounded-lg border border-[#D1D5DB] bg-white text-xs font-semibold text-[#111827] flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{prevNode ? `Anterior (${prevNode.code})` : 'Inicio'}</span>
        </button>

        <button
          type="button"
          disabled={!nextNode}
          onClick={() => nextNode && onNavigateNode(nextNode)}
          className="min-h-[48px] px-3.5 rounded-lg border border-[#D1D5DB] bg-white text-xs font-semibold text-[#111827] flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <span>{nextNode ? `Siguiente (${nextNode.code})` : 'Fin de fase'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // Mobile Bottom Sheet
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-40 flex flex-col justify-end">
        <div
          onClick={onClose}
          aria-hidden="true"
          className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${node.title}`}
          style={{
            transform: `translateY(${dragOffsetY}px)`,
          }}
          className="relative z-10 bg-white rounded-t-3xl border-t border-[#E5E5E5] shadow-[0_-12px_36px_rgba(17,24,39,0.18)] max-h-[70vh] flex flex-col transition-transform duration-150"
        >
          {/* Thumb Drag Handle */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="w-full py-3 flex items-center justify-center touch-none cursor-grab"
          >
            <span className="w-10 h-1.5 bg-[#D1D5DB] rounded-full" />
          </div>
          {panelBody}
        </aside>
      </div>
    );
  }

  // Desktop Side Drawer
  return (
    <aside
      role="dialog"
      aria-label={`Detalle de ${node.title}`}
      className="fixed top-14 right-0 bottom-0 w-[430px] max-w-[90vw] z-30 bg-white border-l border-[#E5E5E5] shadow-[-12px_0_32px_rgba(17,24,39,0.08)] flex flex-col"
    >
      {panelBody}
    </aside>
  );
}
