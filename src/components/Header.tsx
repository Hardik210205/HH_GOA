import React from 'react';
import { Palmtree, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="header-container">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-logo-chip">
            <Palmtree className="w-6 h-6 text-[#0F3D2E]" />
          </div>
          <div>
            <div className="brand-badge">
              <Sparkles className="w-3.5 h-3.5 text-[#EC1868]" />
              <span>OCTOBER 2026 • GOA</span>
            </div>
            <h1 className="brand-title">
              HH GOA 2026 BUILDER PASS GENERATOR
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
