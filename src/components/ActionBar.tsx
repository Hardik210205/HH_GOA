import React, { useState } from 'react';
import { Download, Twitter, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BuilderDetails } from '../types';

interface ActionBarProps {
  builderDetails: BuilderDetails;
  getCanvas: () => HTMLCanvasElement | null;
  onShowToast: (msg: string, type?: 'info' | 'success' | 'warning') => void;
}

export const ActionBar: React.FC<ActionBarProps> = ({ builderDetails, getCanvas, onShowToast }) => {
  const [downloading, setDownloading] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.8 },
      colors: ['#0F3D2E', '#EC1868', '#F4C21A', '#F5EFE0']
    });
  };

  const handleDownload = async () => {
    const canvas = getCanvas();
    if (!canvas) {
      onShowToast('Canvas preview is not ready yet', 'warning');
      return;
    }

    try {
      setDownloading(true);
      const filename = 'hh-goa-2026-builder-pass.png';

      canvas.toBlob((blob) => {
        if (!blob) {
          onShowToast('Failed to create PNG image blob', 'warning');
          setDownloading(false);
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        triggerConfetti();
        onShowToast('High-Res Builder Pass downloaded! Ready to share 🚀', 'success');
        setDownloading(false);
      }, 'image/png', 1.0);
    } catch (err) {
      console.error('Download error:', err);
      onShowToast('Error downloading image', 'warning');
      setDownloading(false);
    }
  };

  const handleShareToX = () => {
    const canvas = getCanvas();
    if (!canvas) {
      onShowToast('Canvas preview is not ready yet', 'warning');
      return;
    }

    // Build Dynamic Shareable Card Link with URL Query Parameters
    const currentOrigin = window.location.origin + window.location.pathname;
    const searchParams = new URLSearchParams();
    if (builderDetails.name) searchParams.set('name', builderDetails.name);
    if (builderDetails.stack) searchParams.set('stack', builderDetails.stack);
    if (builderDetails.builderTitle) searchParams.set('title', builderDetails.builderTitle);
    if (builderDetails.theme) searchParams.set('theme', builderDetails.theme);
    if (builderDetails.cardId) searchParams.set('id', builderDetails.cardId);

    const shareableUrl = searchParams.toString() ? `${currentOrigin}?${searchParams.toString()}` : currentOrigin;

    // Rich Dynamic Tweet Copy tailored to the user's custom details
    const stackInfo = builderDetails.stack.trim() ? ` (${builderDetails.stack.trim()})` : '';
    const titleInfo = builderDetails.builderTitle.trim() ? `\nClass: ${builderDetails.builderTitle.trim()} ⚡` : '';

    const captionText = `🚀 Wheels up for Hacker House Goa 2026! 🌴\n\nJust secured my official Builder Pass${stackInfo}!${titleInfo}\n\nWho else is joining the flight? Get yours here: 👇\n\n#FrameInGoa @HHGoa2026`;

    const twitterIntentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(captionText)}&url=${encodeURIComponent(shareableUrl)}`;

    // 1. INSTANT 0-MS WINDOW OPEN
    window.open(twitterIntentUrl, '_blank');

    // 2. Process image blob: Auto-download & Copy image to clipboard
    canvas.toBlob(async (blob) => {
      if (!blob) return;

      // Auto Download Image File
      const filename = 'hh-goa-2026-builder-pass.png';
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Copy PNG Image to Clipboard
      try {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          onShowToast('Pass downloaded & copied to clipboard! Optional: press Ctrl+V to attach raw image 📸', 'success');
        } else {
          onShowToast('Pass downloaded & X opened! Ready to post 🚀', 'info');
        }
      } catch (e) {
        onShowToast('Pass downloaded & X opened! Ready to post 🚀', 'info');
      }

      triggerConfetti();
    }, 'image/png', 1.0);
  };

  return (
    <div className="card-action-bar flex-col sm:flex-row flex items-center gap-3">
      {/* Download PNG Button */}
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className="action-btn-primary"
      >
        <Download className="w-5 h-5 text-[#F5EFE0]" />
        <span>{downloading ? 'Generating Pass...' : 'Download High-Res Pass PNG'}</span>
      </button>

      {/* Share to X Button */}
      <button
        type="button"
        onClick={handleShareToX}
        className="action-btn-share"
      >
        <Twitter className="w-5 h-5 fill-current" />
        <span>Share Pass to X (#FrameInGoa)</span>
        <Sparkles className="w-4 h-4 text-[#F4C21A] animate-pulse" />
      </button>
    </div>
  );
};
