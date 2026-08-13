import React from 'react';
import { Palette } from 'lucide-react';
import { CanvasTheme } from '../types';
import { CANVAS_THEMES } from '../constants/titles';

interface ThemeSelectorProps {
  currentTheme: CanvasTheme;
  onThemeSelect: (theme: CanvasTheme) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeSelect }) => {
  return (
    <div className="theme-selector-container">
      <label className="form-label">
        <Palette className="w-3.5 h-3.5 text-[#0F3D2E]" />
        <span>Canvas Color Palette</span>
      </label>

      <div className="grid grid-cols-3 gap-2 mt-1">
        {CANVAS_THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => onThemeSelect(theme.id)}
            className={`theme-chip-btn ${currentTheme === theme.id ? 'active' : ''}`}
            style={{
              borderColor: currentTheme === theme.id ? theme.primary : 'rgba(15, 61, 46, 0.15)',
              background: currentTheme === theme.id ? `${theme.primary}10` : '#ffffff'
            }}
          >
            <span className="w-3 h-3 rounded-full shrink-0" style={{ background: theme.primary }} />
            <span className="text-xs font-bold truncate text-[#0F3D2E]">{theme.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
