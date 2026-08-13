import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, RotateCw, Move } from 'lucide-react';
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
          <Move className="w-4 h-4 text-[#EC1868]" />
          <span className="font-bold text-xs text-[#0F3D2E]">
            PREVIEW & REPOSITION (DRAG / SCROLL TO ZOOM)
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
          className="canvas-preview aspect-[1200/630] max-w-[620px]"
        />

        {/* Interactive Drag/Zoom Hint Overlay */}
        <div className="drag-hint-badge">
          <Move className="w-3.5 h-3.5 text-[#F4C21A]" />
          <span>Drag photo to adjust fit</span>
        </div>
      </div>

      {/* Modern Control Bar: Zoom Slider + Quick Rotation Buttons */}
      <div className="viewport-controls flex-wrap gap-3">
        {/* Zoom Controls */}
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <button
            type="button"
            onClick={zoomOutStep}
            className="ctrl-step-btn"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5 text-[#0F3D2E]" />
          </button>

          <span className="text-xs font-bold text-[#0F3D2E] min-w-[70px] text-center">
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
            className="zoom-range-slider flex-1"
          />

          <button
            type="button"
            onClick={zoomInStep}
            className="ctrl-step-btn"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5 text-[#0F3D2E]" />
          </button>
        </div>

        {/* 1-Click Quick Rotation Buttons */}
        <div className="flex items-center gap-2 border-l border-[#0F3D2E]/15 pl-3">
          <button
            type="button"
            onClick={rotateLeft}
            className="rotate-action-btn"
            title="Rotate Left 90°"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#EC1868]" />
            <span>-90°</span>
          </button>

          <button
            type="button"
            onClick={rotateRight}
            className="rotate-action-btn"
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
