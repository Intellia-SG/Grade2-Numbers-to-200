import React, { useState, useEffect } from 'react';
import { STORY_PANELS } from '../../data/storyContent.js';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getStoryPanelNarration } from '../../utils/narration.js';

export default function StoryPhase({ audioEnabled = true, narrate, onCompletePhase }) {
  const [panelIndex, setPanelIndex] = useState(0);

  const panel = STORY_PANELS[panelIndex];
  const isLastPanel = panelIndex === STORY_PANELS.length - 1;

  useEffect(() => {
    if (audioEnabled && panel) {
      narrate(getStoryPanelNarration(panel), audioEnabled);
    }
  }, [panelIndex, audioEnabled, narrate, panel]);

  const handlePrev = () => {
    setPanelIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (!isLastPanel) {
      setPanelIndex((prev) => prev + 1);
    } else {
      onCompletePhase();
    }
  };

  return (
    <div className="story-card-wrapper bounce-in" key={panel.id}>
      {/* 1. Top Full-Width Hero Image Banner */}
      <div className="story-hero-banner">
        <img
          src={panel.image}
          alt={panel.imageAlt || panel.title}
          className="story-hero-img"
        />
      </div>

      {/* 2. Scrollable Body Content Section */}
      <div className="story-content-body">
        {/* Panel Title */}
        <h2 className="story-title-heading">
          {panel.title}
        </h2>

        {/* Narrative Text */}
        <p className="story-paragraph">
          {panel.text}
        </p>

        {/* Summarizing Gold Banner Box */}
        {panel.highlightText && (
          <div className="story-highlight-box">
            {panel.highlightText}
          </div>
        )}
      </div>

      {/* 3. Fixed Footer Navigation Section */}
      <div className="story-footer">
        {/* Back Button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={panelIndex === 0}
          className="btn btn-secondary"
          style={{ opacity: panelIndex === 0 ? 0.4 : 1, cursor: panelIndex === 0 ? 'not-allowed' : 'pointer' }}
        >
          <ArrowLeft size={16} /> Prev
        </button>

        {/* Centered Pagination Dots & Fraction Indicator */}
        <div className="story-dots-wrapper">
          <div className="story-dots-row">
            {STORY_PANELS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`story-dot ${idx === panelIndex ? 'active' : ''}`}
                onClick={() => setPanelIndex(idx)}
                title={`Jump to slide ${idx + 1}`}
              />
            ))}
          </div>
          <span className="story-fraction-text">
            {panelIndex + 1} / {STORY_PANELS.length}
          </span>
        </div>

        {/* Next / Simulate Button */}
        <button type="button" onClick={handleNext} className="btn btn-primary">
          {isLastPanel ? 'Simulate! 🧪' : 'Next Panel'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}



