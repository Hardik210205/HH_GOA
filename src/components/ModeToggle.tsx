import React from 'react';
import { User, IdCard } from 'lucide-react';
import { RenderMode } from '../types';

interface ModeToggleProps {
  mode: RenderMode;
  setMode: (mode: RenderMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, setMode }) => {
  return (
    <div className="mode-toggle-wrapper">
      <button
        type="button"
        onClick={() => setMode('pfp')}
        className={`mode-toggle-btn ${mode === 'pfp' ? 'active' : ''}`}
      >
        <User className="w-4 h-4" />
        <span>PFP Frame</span>
      </button>

      <button
        type="button"
        onClick={() => setMode('id-card')}
        className={`mode-toggle-btn ${mode === 'id-card' ? 'active' : ''}`}
      >
        <IdCard className="w-4 h-4" />
        <span>Builder Pass</span>
      </button>
    </div>
  );
};
