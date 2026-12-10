import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { PHASE_BOARDS, WORLD_BOUNDS } from '../data/phaseCatalog';
import { CameraState, CameraTarget, CanvasNode, PhaseId } from '../types/canvas';

const MIN_ZOOM = 0.16;
const MAX_ZOOM = 2.2;
const CAMERA_TRANSITION_MS = 450;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

interface UseCanvasCameraOptions {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  onActiveTargetChange?: (target: CameraTarget) => void;
}

export function useCanvasCamera({
  viewportRef,
  isMobile,
  onActiveTargetChange,
}: UseCanvasCameraOptions) {
  const [camera, setCamera] = useState<CameraState>({
    x: 0,
    y: 0,
    zoom: 0.5,
    isAnimating: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const cameraRef = useRef<CameraState>(camera);
  cameraRef.current = camera;

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragMovedRef = useRef(false);
  const capturedPointerIdRef = useRef<number | null>(null);
  const lastPanPointRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastPinchRef = useRef<{ dist: number; midX: number; midY: number } | null>(null);
  const velocityRef = useRef<{ vx: number; vy: number; lastTime: number }>({
    vx: 0,
    vy: 0,
    lastTime: 0,
  });
  const inertiaRafRef = useRef<number | null>(null);
  const animationTimerRef = useRef<number | null>(null);
  const hasInitializedRef = useRef(false);

  const stopInertia = useCallback(() => {
    if (inertiaRafRef.current !== null) {
      window.cancelAnimationFrame(inertiaRafRef.current);
      inertiaRafRef.current = null;
    }
  }, []);

  const startInertia = useCallback(() => {
    stopInertia();

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const now = performance.now();
    const { vx, vy, lastTime } = velocityRef.current;
    if (now - lastTime > 90) return;

    let curVx = vx;
    let curVy = vy;
    if (Math.hypot(curVx, curVy) < 0.12) return;

    let prevFrameTime = now;

    const step = (frameTime: number) => {
      const dt = Math.min(32, Math.max(8, frameTime - prevFrameTime));
      prevFrameTime = frameTime;

      const decay = Math.pow(0.92, dt / 16.67);
      curVx *= decay;
      curVy *= decay;

      if (Math.hypot(curVx, curVy) < 0.02) {
        inertiaRafRef.current = null;
        return;
      }

      setCamera((prev) => ({
        ...prev,
        x: prev.x + curVx * dt,
        y: prev.y + curVy * dt,
        isAnimating: false,
      }));

      inertiaRafRef.current = window.requestAnimationFrame(step);
    };

    inertiaRafRef.current = window.requestAnimationFrame(step);
  }, [stopInertia]);

  const scheduleAnimationEnd = useCallback(() => {
    if (animationTimerRef.current !== null) {
      window.clearTimeout(animationTimerRef.current);
    }
    animationTimerRef.current = window.setTimeout(() => {
      setCamera((prev) => (prev.isAnimating ? { ...prev, isAnimating: false } : prev));
    }, CAMERA_TRANSITION_MS + 20);
  }, []);

  useEffect(() => {
    return () => {
      stopInertia();
      if (animationTimerRef.current !== null) {
        window.clearTimeout(animationTimerRef.current);
      }
    };
  }, [stopInertia]);

  const getViewportSize = useCallback(() => {
    const el = viewportRef.current;
    if (!el) {
      return { width: window.innerWidth, height: window.innerHeight };
    }
    return { width: el.clientWidth, height: el.clientHeight };
  }, [viewportRef]);

  const fitRect = useCallback(
    (
      rect: { x: number; y: number; width: number; height: number },
      padding: { top: number; right: number; bottom: number; left: number },
      animate = true,
      maxAllowedZoom = 1.35
    ) => {
      stopInertia();
      const { width: vw, height: vh } = getViewportSize();
      const availW = Math.max(120, vw - padding.left - padding.right);
      const availH = Math.max(120, vh - padding.top - padding.bottom);

      const nextZoom = clamp(
        Math.min(availW / rect.width, availH / rect.height),
        MIN_ZOOM,
        maxAllowedZoom
      );

      const centerX = rect.x + rect.width / 2;
      const centerY = rect.y + rect.height / 2;
      const targetScreenX = padding.left + availW / 2;
      const targetScreenY = padding.top + availH / 2;

      const nextX = targetScreenX - centerX * nextZoom;
      const nextY = targetScreenY - centerY * nextZoom;

      setCamera({
        x: nextX,
        y: nextY,
        zoom: nextZoom,
        isAnimating: animate,
      });

      if (animate) {
        scheduleAnimationEnd();
      }
    },
    [getViewportSize, scheduleAnimationEnd, stopInertia]
  );

  const fitOverview = useCallback(
    (animate = true) => {
      const padding = isMobile
        ? { top: 64, right: 16, bottom: 92, left: 16 }
        : { top: 72, right: 48, bottom: 96, left: 48 };
      fitRect(WORLD_BOUNDS, padding, animate, 1.0);
      onActiveTargetChange?.('overview');
    },
    [fitRect, isMobile, onActiveTargetChange]
  );

  const focusPhase = useCallback(
    (phaseId: PhaseId, animate = true) => {
      const board = PHASE_BOARDS.find((b) => b.id === phaseId);
      if (!board) return;
      const padding = isMobile
        ? { top: 64, right: 16, bottom: 92, left: 16 }
        : { top: 76, right: 64, bottom: 96, left: 64 };
      fitRect(board.worldRect, padding, animate, 1.15);
      onActiveTargetChange?.(phaseId);
    },
    [fitRect, isMobile, onActiveTargetChange]
  );

  const focusNode = useCallback(
    (node: CanvasNode, animate = true) => {
      const board = PHASE_BOARDS.find((b) => b.id === node.phaseId);
      if (!board) return;

      const nodeWorldRect = {
        x: board.worldRect.x + node.rect.x,
        y: board.worldRect.y + node.rect.y,
        width: node.rect.width,
        height: node.rect.height,
      };

      const { height: vh } = getViewportSize();

      // Leave clear room for SideDrawer (desktop) or BottomSheet (mobile)
      const padding = isMobile
        ? { top: 64, right: 20, bottom: Math.round(vh * 0.46), left: 20 }
        : { top: 88, right: 450, bottom: 108, left: 96 };

      fitRect(nodeWorldRect, padding, animate, isMobile ? 1.1 : 1.25);
      onActiveTargetChange?.(node.phaseId);
    },
    [fitRect, getViewportSize, isMobile, onActiveTargetChange]
  );

  const zoomAtPoint = useCallback(
    (nextZoomRaw: number, screenX: number, screenY: number, animate = false) => {
      stopInertia();
      const prev = cameraRef.current;
      const nextZoom = clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM);
      if (Math.abs(nextZoom - prev.zoom) < 0.0001) return;

      const worldX = (screenX - prev.x) / prev.zoom;
      const worldY = (screenY - prev.y) / prev.zoom;

      const nextX = screenX - worldX * nextZoom;
      const nextY = screenY - worldY * nextZoom;

      setCamera({
        x: nextX,
        y: nextY,
        zoom: nextZoom,
        isAnimating: animate,
      });

      if (animate) {
        scheduleAnimationEnd();
      }
    },
    [scheduleAnimationEnd, stopInertia]
  );

  const zoomBy = useCallback(
    (multiplier: number) => {
      const { width: vw, height: vh } = getViewportSize();
      zoomAtPoint(cameraRef.current.zoom * multiplier, vw / 2, vh / 2, true);
    },
    [getViewportSize, zoomAtPoint]
  );

  const panToWorldCenter = useCallback(
    (worldX: number, worldY: number, animate = false) => {
      stopInertia();
      const { width: vw, height: vh } = getViewportSize();
      const prev = cameraRef.current;
      setCamera({
        x: vw / 2 - worldX * prev.zoom,
        y: vh / 2 - worldY * prev.zoom,
        zoom: prev.zoom,
        isAnimating: animate,
      });
      if (animate) {
        scheduleAnimationEnd();
      }
    },
    [getViewportSize, scheduleAnimationEnd, stopInertia]
  );

  // Initial framing in Vista General on mount
  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      fitOverview(false);
    }
  }, [fitOverview]);

  // Keep wheel zoom & Safari gesture events attached non-passively so browser page zoom never fights canvas zoom
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      stopInertia();
      const rect = el.getBoundingClientRect();
      const screenX = e.clientX - rect.left;
      const screenY = e.clientY - rect.top;

      // Trackpad horizontal+vertical pan without ctrlKey
      if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY) * 0.8 && Math.abs(e.deltaX) > 2) {
        setCamera((prev) => ({
          ...prev,
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY,
          isAnimating: false,
        }));
        return;
      }

      const sensitivity = e.ctrlKey ? 0.01 : 0.0018;
      const factor = Math.exp(-e.deltaY * sensitivity);
      zoomAtPoint(cameraRef.current.zoom * factor, screenX, screenY, false);
    };

    const preventGesture = (e: Event) => {
      e.preventDefault();
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('gesturestart', preventGesture, { passive: false });
    el.addEventListener('gesturechange', preventGesture, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('gesturestart', preventGesture);
      el.removeEventListener('gesturechange', preventGesture);
    };
  }, [stopInertia, viewportRef, zoomAtPoint]);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Only primary mouse button or touch/pen
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      stopInertia();
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      dragMovedRef.current = false;
      velocityRef.current = { vx: 0, vy: 0, lastTime: performance.now() };

      if (pointersRef.current.size === 1) {
        lastPanPointRef.current = { x: e.clientX, y: e.clientY, time: performance.now() };
        lastPinchRef.current = null;
      } else if (pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        lastPinchRef.current = { dist, midX, midY };
        lastPanPointRef.current = null;
        setIsDragging(true);
      }
    },
    [stopInertia]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!pointersRef.current.has(e.pointerId)) return;
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 1 && lastPanPointRef.current) {
        const now = performance.now();
        const dx = e.clientX - lastPanPointRef.current.x;
        const dy = e.clientY - lastPanPointRef.current.y;

        if (!dragMovedRef.current && Math.hypot(dx, dy) < 5) {
          return;
        }

        if (!dragMovedRef.current) {
          dragMovedRef.current = true;
          setIsDragging(true);
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
            capturedPointerIdRef.current = e.pointerId;
          } catch {
            // Ignore capture errors on synthetic pointers
          }
        }

        const dt = Math.max(4, now - lastPanPointRef.current.time);
        const instVx = clamp(dx / dt, -3.2, 3.2);
        const instVy = clamp(dy / dt, -3.2, 3.2);
        velocityRef.current = {
          vx: velocityRef.current.vx * 0.55 + instVx * 0.45,
          vy: velocityRef.current.vy * 0.55 + instVy * 0.45,
          lastTime: now,
        };

        lastPanPointRef.current = { x: e.clientX, y: e.clientY, time: now };
        setCamera((prev) => ({
          ...prev,
          x: prev.x + dx,
          y: prev.y + dy,
          isAnimating: false,
        }));
      } else if (pointersRef.current.size === 2 && lastPinchRef.current) {
        const el = viewportRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;

        if (lastPinchRef.current.dist > 10 && dist > 10) {
          dragMovedRef.current = true;
          const prev = cameraRef.current;
          const scaleRatio = dist / lastPinchRef.current.dist;
          const nextZoom = clamp(prev.zoom * scaleRatio, MIN_ZOOM, MAX_ZOOM);

          const prevMidLocalX = lastPinchRef.current.midX - rect.left;
          const prevMidLocalY = lastPinchRef.current.midY - rect.top;
          const curMidLocalX = midX - rect.left;
          const curMidLocalY = midY - rect.top;

          const worldMidX = (prevMidLocalX - prev.x) / prev.zoom;
          const worldMidY = (prevMidLocalY - prev.y) / prev.zoom;

          const nextX = curMidLocalX - worldMidX * nextZoom;
          const nextY = curMidLocalY - worldMidY * nextZoom;

          setCamera({
            x: nextX,
            y: nextY,
            zoom: nextZoom,
            isAnimating: false,
          });
        }

        lastPinchRef.current = { dist, midX, midY };
      }
    },
    [viewportRef]
  );

  const onPointerUpOrCancel = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (capturedPointerIdRef.current === e.pointerId) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
        capturedPointerIdRef.current = null;
      }

      const wasPinching = pointersRef.current.size >= 2;
      pointersRef.current.delete(e.pointerId);

      if (pointersRef.current.size === 1) {
        const remaining = Array.from(pointersRef.current.values())[0];
        lastPanPointRef.current = {
          x: remaining.x,
          y: remaining.y,
          time: performance.now(),
        };
        velocityRef.current = { vx: 0, vy: 0, lastTime: performance.now() };
        lastPinchRef.current = null;
      } else if (pointersRef.current.size === 0) {
        const shouldGlide =
          !wasPinching &&
          dragMovedRef.current &&
          e.type !== 'pointercancel';
        lastPanPointRef.current = null;
        lastPinchRef.current = null;
        setIsDragging(false);

        if (shouldGlide) {
          startInertia();
        }
      }
    },
    [startInertia]
  );

  const wasDragging = useCallback(() => dragMovedRef.current, []);

  return {
    camera,
    isDragging,
    fitOverview,
    focusPhase,
    focusNode,
    zoomBy,
    panToWorldCenter,
    wasDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerUpOrCancel,
      onPointerCancel: onPointerUpOrCancel,
    },
  };
}
