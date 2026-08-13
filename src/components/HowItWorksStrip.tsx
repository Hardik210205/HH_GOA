import React from 'react';
import { Upload, Sliders, Share2, Sparkles, X } from 'lucide-react';

interface HowItWorksStripProps {
  onClose?: () => void;
}

export const HowItWorksStrip: React.FC<HowItWorksStripProps> = ({ onClose }) => {
  return (
    <div className="how-it-works-banner">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F4C21A]" />
          <h3 className="font-bold text-sm text-[#0F3D2E] tracking-wide">
            3 EASY STEPS TO CREATE YOUR FRAME
          </h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 hover:bg-[#0F3D2E]/10 rounded-full">
            <X className="w-4 h-4 text-[#0F3D2E]" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="step-card">
          <div className="step-num">1</div>
          <Upload className="w-5 h-5 text-[#EC1868]" />
          <div>
            <h4 className="font-bold text-xs text-[#0F3D2E]">Upload Photo</h4>
            <p className="text-[11px] text-[#0F3D2E]/70">Accepts JPG, PNG, or HEIC. Auto-crops to circle.</p>
          </div>
        </div>

        <div className="step-card">
          <div className="step-num">2</div>
          <Sliders className="w-5 h-5 text-[#F4C21A]" />
          <div>
            <h4 className="font-bold text-xs text-[#0F3D2E]">Adjust & Zoom</h4>
            <p className="text-[11px] text-[#0F3D2E]/70">Drag to fit photo, pinch or scroll to scale.</p>
          </div>
        </div>

        <div className="step-card">
          <div className="step-num">3</div>
          <Share2 className="w-5 h-5 text-[#EC1868]" />
          <div>
            <h4 className="font-bold text-xs text-[#0F3D2E]">Download & Share</h4>
            <p className="text-[11px] text-[#0F3D2E]/70">High-res PNG download with #FrameInGoa tag.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
