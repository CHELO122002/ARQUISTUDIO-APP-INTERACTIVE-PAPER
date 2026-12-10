import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CanvasConnections } from './components/CanvasConnections';
import { DetailPanel } from './components/DetailPanel';
import { FloatingHud } from './components/FloatingHud';
import { GraphicLightbox } from './components/GraphicLightbox';
import { InstitutionalHeader } from './components/InstitutionalHeader';
import { Minimap } from './components/Minimap';
import { PhaseBoard } from './components/PhaseBoard';
import { PHASE_BOARDS } from './data/phaseCatalog';
import { useCanvasCamera } from './hooks/useCanvasCamera';
import { CameraTarget, CanvasNode, GraphicPlate } from './types/canvas';

export default function App() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>(() =>
    typeof window !== 'undefined'
      ? { width: window.innerWidth, height: window.innerHeight }
      : { width: 1440, height: 900 }
  );
  const [activeTarget, setActiveTarget] = useState<CameraTarget>('overview');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedGlossaryTermId, setSelectedGlossaryTermId] = useState<string | null>(null);
  const [isSpacePanning, setIsSpacePanning] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    plates: GraphicPlate[];
    initialIndex: number;
    contextTitle: string;
  } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsMobile(w < 768);
      setViewportSize({ width: w, height: h });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const {
    camera,
    isDragging,
    fitOverview,
    focusPhase,
    focusNode,
    zoomBy,
    panToWorldCenter,
    wasDragging,
    handlers,
  } = useCanvasCamera({
    viewportRef,
    isMobile,
    onActiveTargetChange: setActiveTarget,
  });

  const selectedEntry = useMemo(() => {
    if (!selectedNodeId) return { node: null, board: null };
    for (const board of PHASE_BOARDS) {
      const found = board.nodes.find((n) => n.id === selectedNodeId);
      if (found) {
        return { node: found, board };
      }
    }
    return { node: null, board: null };
  }, [selectedNodeId]);

  const handleSelectTarget = useCallback(
    (target: CameraTarget) => {
      setSelectedNodeId(null);
      setSelectedGlossaryTermId(null);
      if (target === 'overview') {
        fitOverview(true);
      } else {
        focusPhase(target, true);
      }
    },
    [fitOverview, focusPhase]
  );

  const handleSelectNode = useCallback(
    (node: CanvasNode, termId?: string) => {
      setSelectedNodeId(node.id);
      setSelectedGlossaryTermId(termId ?? null);
      focusNode(node, true);
    },
    [focusNode]
  );

  const handleCloseDetail = useCallback(() => {
    setSelectedNodeId(null);
    setSelectedGlossaryTermId(null);
  }, []);

  const handleOpenLightbox = useCallback(
    (plates: GraphicPlate[], initialIndex: number, contextTitle: string) => {
      if (plates.length === 0) return;
      setLightboxState({ plates, initialIndex, contextTitle });
    },
    []
  );

  // Desktop keyboard shortcuts (0/1/2/3, +/-, Esc, Spacebar pan)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxState) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setIsSpacePanning(true);
        return;
      }

      if (e.key === 'Escape' && selectedNodeId) {
        setSelectedNodeId(null);
        return;
      }
      if (e.key === '0') {
        handleSelectTarget('overview');
        return;
      }
      if (e.key === 'i' || e.key === 'I') {
        handleSelectTarget('intro-0');
        return;
      }
      if (e.key === 'g' || e.key === 'G') {
        handleSelectTarget('glosario-05');
        return;
      }
      if (e.key === '1') {
        handleSelectTarget('fase-1');
        return;
      }
      if (e.key === '2') {
        handleSelectTarget('fase-2');
        return;
      }
      if (e.key === '3') {
        handleSelectTarget('fase-3');
        return;
      }
      if (e.key === '+' || e.key === '=') {
        zoomBy(1.2);
        return;
      }
      if (e.key === '-') {
        zoomBy(1 / 1.2);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setIsSpacePanning(false);
      }
    };

    const handleBlur = () => {
      setIsSpacePanning(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [handleSelectTarget, lightboxState, selectedNodeId, zoomBy]);

  return (
    <div className="relative w-full h-full bg-[#F8F9FA] text-[#111827] overflow-hidden overscroll-none">
      <InstitutionalHeader onResetOverview={() => handleSelectTarget('overview')} />

      {/* Infinite Canvas Viewport */}
      <main
        ref={viewportRef}
        aria-label="Lienzo espacial infinito del proyecto"
        {...handlers}
        onClick={() => {
          if (wasDragging() || isSpacePanning) return;
          if (selectedNodeId) {
            setSelectedNodeId(null);
          }
        }}
        style={{ touchAction: 'none' }}
        className={`absolute inset-0 touch-none overscroll-none select-none overflow-hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* GPU Transformed World Stage */}
        <div
          style={{
            transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
            transition: camera.isAnimating
              ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className={`canvas-gpu motion-smooth absolute top-0 left-0 ${
            isSpacePanning ? 'pointer-events-none' : ''
          }`}
        >
          {/* Vast Technical Swiss Paper Grid Plane */}
          <div
            aria-hidden="true"
            style={{
              left: -3200,
              top: -2400,
              width: 9600,
              height: 7200,
              backgroundImage:
                'linear-gradient(to right, #E5E5E5 1px, transparent 1px), linear-gradient(to bottom, #E5E5E5 1px, transparent 1px), linear-gradient(to right, #ECEEEF 1px, transparent 1px), linear-gradient(to bottom, #ECEEEF 1px, transparent 1px)',
              backgroundSize: '160px 160px, 160px 160px, 32px 32px, 32px 32px',
            }}
            className="absolute pointer-events-none"
          />

          {/* Orthogonal Flow Connectors */}
          <CanvasConnections />

          {/* Phase 1, Phase 2, Phase 3 Containers */}
          {PHASE_BOARDS.map((board) => (
            <PhaseBoard
              key={board.id}
              board={board}
              selectedNodeId={selectedNodeId}
              onSelectNode={handleSelectNode}
              onOpenLightbox={handleOpenLightbox}
              wasDragging={wasDragging}
            />
          ))}
        </div>
      </main>

      {/* Desktop Minimap */}
      <Minimap
        camera={camera}
        viewportSize={viewportSize}
        onPanToWorldCenter={panToWorldCenter}
      />

      {/* Minimalist Floating HUD + Zoom Controls */}
      <FloatingHud
        activeTarget={activeTarget}
        zoom={camera.zoom}
        onSelectTarget={handleSelectTarget}
        onZoomIn={() => zoomBy(1.22)}
        onZoomOut={() => zoomBy(1 / 1.22)}
        onReset={() => handleSelectTarget('overview')}
      />

      {/* Desktop SideDrawer / Mobile BottomSheet */}
      <DetailPanel
        node={selectedEntry.node}
        board={selectedEntry.board}
        selectedGlossaryTermId={selectedGlossaryTermId}
        isMobile={isMobile}
        onClose={handleCloseDetail}
        onNavigateNode={handleSelectNode}
        onClearGlossaryTerm={() => setSelectedGlossaryTermId(null)}
        onOpenLightbox={handleOpenLightbox}
      />

      {/* Interactive Zoom Lightbox for Linked Architectural Plates */}
      {lightboxState && (
        <GraphicLightbox
          plates={lightboxState.plates}
          initialIndex={lightboxState.initialIndex}
          contextTitle={lightboxState.contextTitle}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}
