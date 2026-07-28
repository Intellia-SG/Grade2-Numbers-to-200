import React from 'react';

export default function ProgressMap({ currentPhase, phaseComplete = {}, onSelectPhase }) {
  const phases = [
    { key: 'intro', label: 'INTRO', icon: '🏠' },
    { key: 'wonder', label: 'WONDER', icon: '🤔' },
    { key: 'story', label: 'STORY', icon: '📖' },
    { key: 'simulate', label: 'SIMULATE', icon: '🧪' },
    { key: 'play', label: 'PRACTICE', icon: '🎮' },
    { key: 'reflect', label: 'REFLECT', icon: '📓' },
  ];

  return (
    <nav className="journey-bar" aria-label="Lesson Journey Navigation">
      {phases.map((p, idx) => {
        const isActive = currentPhase === p.key;
        const isComplete = !!phaseComplete[p.key];

        return (
          <React.Fragment key={p.key}>
            <button
              type="button"
              onClick={() => onSelectPhase(p.key)}
              className={`journey-step ${isActive ? 'active' : ''}`}
              title={p.label}
            >
              <span className="journey-step-icon">
                {isComplete ? '✅' : p.icon}
              </span>
              <span className="journey-step-label">{p.label}</span>
            </button>
            {idx < phases.length - 1 && <div className="journey-connector" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
