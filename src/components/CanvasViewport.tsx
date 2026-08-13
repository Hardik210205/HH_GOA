import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, RotateCw, Move, Sparkles } from 'lucide-react';
import { ImageCropState, BuilderDetails } from '../types';
import { drawBuilderIDCard } from '../utils/canvasRenderer';
import { loadImage } from '../utils/heicHelper';

interface CanvasViewportProps {
  imageSrc: string | null;
  cropState: ImageCropState;
  setCropState: React.Dispatch<React.SetStateAction<ImageCropState>>;
  builderDetails: BuilderDetails;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

export const CanvasViewport: React.FC<CanvasViewportProps> = ({
  imageSrc,
  cropState,
  setCropState,
  builderDetails,
  onCanvasReady
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const initialCropPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Load Image whenever imageSrc changes
  useEffect(() => {
    if (!imageSrc) {
      setLoadedImg(null);
      return;
    }

    let isMounted = true;
    loadImage(imageSrc)
      .then((img) => {
        if (isMounted) setLoadedImg(img);
      })
      .catch((err) => console.error('Failed to load image into canvas:', err));

    return () => {
      isMounted = false;
    };
  }, [imageSrc]);

  // Render Canvas Callback
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1200;
    canvas.height = 630;
    drawBuilderIDCard(ctx, loadedImg, cropState, builderDetails);

    if (onCanvasReady) {
      onCanvasReady(canvas);
    }
  }, [loadedImg, cropState, builderDetails, onCanvasReady]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  // Non-passive Native Wheel Event Listener to prevent browser page zoom & scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const zoomFactor = e.deltaY < 0 ? 0.05 : -0.05;
      setCropState((prev) => ({
        ...prev,
        scale: Math.min(2.5, Math.max(0.5, prev.scale + zoomFactor))
      }));
    };

    container.addEventListener('wheel', handleNativeWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleNativeWheel);
    };
  }, [setCropState]);

  // Dragging Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    initialCropPos.current = { x: cropState.x, y: cropState.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartPos.current.x;
    const deltaY = e.clientY - dragStartPos.current.y;
    setCropState((prev) => ({
      ...prev,
      x: initialCropPos.current.x + deltaX,
      y: initialCropPos.current.y + deltaY
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Dragging Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setIsDragging(true);
      dragStartPos.current = { x: touch.clientX, y: touch.clientY };
      initialCropPos.current = { x: cropState.x, y: cropState.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - dragStartPos.current.x;
    const deltaY = touch.clientY - dragStartPos.current.y;
    setCropState((prev) => ({
      ...prev,
      x: initialCropPos.current.x + deltaX,
      y: initialCropPos.current.y + deltaY
    }));
  };

  // Quick Action Handlers
  const rotateLeft = () => {
    setCropState((prev) => ({
      ...prev,
      rotation: (prev.rotation - 90) % 360
    }));
  };

  const rotateRight = () => {
    setCropState((prev) => ({
      ...prev,
      rotation: (prev.rotation + 90) % 360
    }));
  };

  const zoomOutStep = () => {
    setCropState((prev) => ({
      ...prev,
      scale: Math.max(0.5, prev.scale - 0.1)
    }));
  };

  const zoomInStep = () => {
    setCropState((prev) => ({
      ...prev,
      scale: Math.min(2.5, prev.scale + 0.1)
    }));
  };

  const resetPosition = () => {
    setCropState({ x: 0, y: 0, scale: 1.0, rotation: 0 });
  };

  return (
    <div className="canvas-viewport-card">
      <div className="viewport-header">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#EC1868]" />
          <span className="font-bold text-xs text-[#0F3D2E] tracking-wide">
            LIVE BUILDER PASS PREVIEW
          </span>
        </div>
        <button
          type="button"
          onClick={resetPosition}
          className="reset-btn"
          title="Reset photo position and zoom"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div
        ref={containerRef}
        className={`canvas-container ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        <canvas
          ref={canvasRef}
          className="canvas-preview aspect-[1200/630] w-full"
        />

        {/* Interactive Drag/Zoom Hint Overlay */}
        <div className="drag-hint-badge">
          <Move className="w-3.5 h-3.5 text-[#F4C21A]" />
          <span>Drag photo to position</span>
        </div>
      </div>

      {/* Modern Responsive Control Bar */}
      <div className="viewport-controls">
        {/* Zoom Controls Row */}
        <div className="flex items-center gap-2 w-full sm:w-auto flex-1">
          <button
            type="button"
            onClick={zoomOutStep}
            className="ctrl-step-btn shrink-0"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5 text-[#0F3D2E]" />
          </button>

          <span className="text-xs font-bold text-[#0F3D2E] min-w-[64px] text-center shrink-0">
            Zoom: {Math.round(cropState.scale * 100)}%
          </span>

          <input
            type="range"
            min="0.5"
            max="2.5"
            step="0.05"
            value={cropState.scale}
            onChange={(e) =>
              setCropState((prev) => ({ ...prev, scale: parseFloat(e.target.value) }))
            }
            className="zoom-range-slider flex-1 min-w-[80px]"
          />

          <button
            type="button"
            onClick={zoomInStep}
            className="ctrl-step-btn shrink-0"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5 text-[#0F3D2E]" />
          </button>
        </div>

        {/* 1-Click Quick Rotation Buttons Row */}
        <div className="flex items-center justify-center gap-2.5 border-t sm:border-t-0 sm:border-l border-[#0F3D2E]/15 pt-2.5 sm:pt-0 sm:pl-3 w-full sm:w-auto shrink-0">
          <span className="text-[11px] font-bold text-[#0F3D2E]/70 sm:hidden">Rotate:</span>
          <button
            type="button"
            onClick={rotateLeft}
            className="rotate-action-btn flex-1 sm:flex-initial justify-center"
            title="Rotate Left 90°"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#EC1868]" />
            <span>-90°</span>
          </button>

          <button
            type="button"
            onClick={rotateRight}
            className="rotate-action-btn flex-1 sm:flex-initial justify-center"
            title="Rotate Right 90°"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#EC1868]" />
            <span>+90°</span>
          </button>
        </div>
      </div>
    </div>
  );
};
