import React, { useState, useRef, useEffect } from 'react';
import { ImageCropState, BuilderDetails, CanvasTheme } from './types';
import { SAMPLE_AVATARS } from './utils/sampleAvatars';
import { getRandomBuilderTitle, generateCardId } from './constants/titles';
import { Header } from './components/Header';
import { PhotoUploader } from './components/PhotoUploader';
import { CanvasViewport } from './components/CanvasViewport';
import { BuilderForm } from './components/BuilderForm';
import { ActionBar } from './components/ActionBar';
import { ToastNotification } from './components/ToastNotification';
import { Palmtree } from 'lucide-react';

export const App: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(SAMPLE_AVATARS[0].url);
  const [cropState, setCropState] = useState<ImageCropState>({
    x: 0,
    y: 0,
    scale: 1.0,
    rotation: 0
  });

  const [builderDetails, setDetails] = useState<BuilderDetails>({
    name: 'Satoshi Nakamoto',
    stack: 'AI & Agentic Systems',
    builderTitle: getRandomBuilderTitle(),
    cardId: generateCardId(),
    theme: 'emerald'
  });

  const [toast, setToast] = useState<{ msg: string; type: 'info' | 'success' | 'warning' } | null>(null);
  const activeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto-parse shareable URL parameters (both concise and full keys) on mount
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const name = searchParams.get('n') || searchParams.get('name');
      const stack = searchParams.get('s') || searchParams.get('stack');
      const title = searchParams.get('t') || searchParams.get('title');
      const theme = (searchParams.get('c') || searchParams.get('theme')) as CanvasTheme;
      const cardId = searchParams.get('id');

      if (name || stack || title || theme || cardId) {
        setDetails((prev) => ({
          name: name ?? prev.name,
          stack: stack ?? prev.stack,
          builderTitle: title ?? prev.builderTitle,
          theme: (theme && ['emerald', 'sunset', 'ocean'].includes(theme)) ? theme : prev.theme,
          cardId: cardId ?? prev.cardId
        }));
      }
    } catch (e) {
      console.error('Failed to parse URL params:', e);
    }
  }, []);

  const handleShowToast = (msg: string, type: 'info' | 'success' | 'warning' = 'info') => {
    setToast({ msg, type });
  };

  const handleImageSelected = (newImageSrc: string) => {
    setImageSrc(newImageSrc);
    // Reset position when a new photo is loaded
    setCropState({ x: 0, y: 0, scale: 1.0, rotation: 0 });
    handleShowToast('Photo updated! Drag or zoom to adjust position.', 'info');
  };

  return (
    <div className="app-container">
      {/* Toast Notification Popup */}
      {toast && (
        <ToastNotification
          message={toast.msg}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <main className="main-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Photo Uploader & Builder Badge Form */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <PhotoUploader
              onImageSelected={handleImageSelected}
              currentImage={imageSrc}
            />

            <BuilderForm
              details={builderDetails}
              setDetails={setDetails}
            />
          </div>

          {/* Right Column: Sticky Hero Builder Pass Viewport & Actions Panel */}
          <div className="lg:col-span-7 sticky-hero-panel flex flex-col gap-5">
            <CanvasViewport
              imageSrc={imageSrc}
              cropState={cropState}
              setCropState={setCropState}
              builderDetails={builderDetails}
              onCanvasReady={(canvas) => {
                activeCanvasRef.current = canvas;
              }}
            />

            <ActionBar
              builderDetails={builderDetails}
              getCanvas={() => activeCanvasRef.current}
              onShowToast={handleShowToast}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer-container">
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0F3D2E]/80">
          <Palmtree className="w-4 h-4 text-[#F4C21A]" />
          <span>HH GOA 2026 OFFICIAL BUILDER PASS GENERATOR</span>
          <span>•</span>
          <span className="text-[#EC1868]">#FrameInGoa</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
