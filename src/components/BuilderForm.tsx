import React from 'react';
import { Sparkles, Dices, User, Code, Award, RefreshCw, Hash } from 'lucide-react';
import { BuilderDetails, CanvasTheme } from '../types';
import { getRandomBuilderTitle, STACK_SUGGESTIONS, BUILDER_TITLES, generateCardId } from '../constants/titles';
import { ThemeSelector } from './ThemeSelector';

interface BuilderFormProps {
  details: BuilderDetails;
  setDetails: React.Dispatch<React.SetStateAction<BuilderDetails>>;
}

export const BuilderForm: React.FC<BuilderFormProps> = ({ details, setDetails }) => {
  const handleRerollTitle = () => {
    const newTitle = getRandomBuilderTitle(details.builderTitle);
    setDetails((prev) => ({ ...prev, builderTitle: newTitle }));
  };

  const handleRerollCardId = () => {
    setDetails((prev) => ({ ...prev, cardId: generateCardId() }));
  };

  const handleThemeSelect = (theme: CanvasTheme) => {
    setDetails((prev) => ({ ...prev, theme }));
  };

  return (
    <div className="builder-form-card">
      <div className="section-label">
        <Sparkles className="w-4 h-4 text-[#F4C21A]" />
        <span>BUILDER BADGE DETAILS</span>
      </div>

      <div className="form-fields-grid">
        {/* Theme Selector */}
        <ThemeSelector currentTheme={details.theme} onThemeSelect={handleThemeSelect} />

        {/* Builder Name Field */}
        <div className="form-group">
          <label className="form-label">
            <User className="w-3.5 h-3.5 text-[#0F3D2E]" />
            <span>Builder Name</span>
          </label>
          <input
            type="text"
            value={details.name}
            onChange={(e) => setDetails((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="e.g. Satoshi Nakamoto"
            className="form-input"
            maxLength={30}
          />
        </div>

        {/* Stack Field */}
        <div className="form-group">
          <label className="form-label">
            <Code className="w-3.5 h-3.5 text-[#0F3D2E]" />
            <span>Stack / Specialization</span>
          </label>
          <input
            type="text"
            value={details.stack}
            onChange={(e) => setDetails((prev) => ({ ...prev, stack: e.target.value }))}
            placeholder="e.g. AI & Full-Stack Engine"
            className="form-input"
            maxLength={36}
          />

          {/* Quick Stack Suggestion Chips */}
          <div className="stack-chips-wrapper">
            {STACK_SUGGESTIONS.slice(0, 4).map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setDetails((prev) => ({ ...prev, stack: suggestion }))}
                className="chip-btn"
              >
                + {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Builder Title (Auto-Generated / Rerollable / Quick Select) */}
        <div className="form-group col-span-full">
          <div className="flex items-center justify-between mb-1">
            <label className="form-label">
              <Award className="w-3.5 h-3.5 text-[#EC1868]" />
              <span>Builder Title Class</span>
            </label>
            <button
              type="button"
              onClick={handleRerollTitle}
              className="reroll-btn"
            >
              <Dices className="w-4 h-4 text-[#EC1868] animate-bounce-short" />
              <span>Reroll Title 🎲</span>
            </button>
          </div>

          <div className="title-display-box">
            <input
              type="text"
              value={details.builderTitle}
              onChange={(e) => setDetails((prev) => ({ ...prev, builderTitle: e.target.value }))}
              className="title-edit-input-pill"
              placeholder="e.g. Prompt Whisperer ⚡"
              maxLength={35}
            />
          </div>

          {/* Quick Title Suggestion Chips */}
          <div className="stack-chips-wrapper mt-2">
            {BUILDER_TITLES.slice(0, 5).map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => setDetails((prev) => ({ ...prev, builderTitle: title }))}
                className={`chip-btn ${details.builderTitle === title ? 'chip-btn-active' : ''}`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>

        {/* Card ID Badge Box */}
        <div className="card-id-badge-box">
          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4 text-[#0F3D2E]" />
            <span className="text-xs font-bold text-[#0F3D2E]/70">Card ID:</span>
            <span className="card-id-val">{details.cardId}</span>
          </div>
          <button
            type="button"
            onClick={handleRerollCardId}
            className="new-id-btn"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New ID</span>
          </button>
        </div>
      </div>
    </div>
  );
};
