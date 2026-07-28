import React, { useState, useEffect } from 'react';
import BadgePanel from '../gamification/BadgePanel.jsx';
import Mascot from '../shared/Mascot.jsx';
import { getReflectPromptNarration } from '../../utils/narration.js';
import { Award, CheckCircle2, Send } from 'lucide-react';

export default function ReflectPhase({ state, audioEnabled = true, narrate }) {
  const [reflectionText, setReflectionText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (audioEnabled) {
      narrate(getReflectPromptNarration(), audioEnabled);
    }
  }, [audioEnabled, narrate]);

  const handleSubmitJournal = (e) => {
    e.preventDefault();
    if (reflectionText.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '640px', margin: '1rem auto', textAlign: 'center', padding: '1.75rem' }}>
      <div className="topic-badge">
        <CheckCircle2 size={14} /> PHASE 5 — REFLECT & CERTIFICATE
      </div>

      <h2 className="font-display" style={{ fontSize: '2rem', color: '#ffc107', marginBottom: '0.5rem' }}>
        Lesson Completed! 🎉
      </h2>

      <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '1rem', marginBottom: '1.5rem' }}>
        You've mastered Numbers to 200! Share your learning reflection with LearnFlow AI below.
      </p>

      {/* Journal Entry Form */}
      <div className="glass-card" style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '1.25rem', marginBottom: '1.75rem', textAlign: 'left' }}>
        <h4 className="font-display" style={{ color: '#ffc107', fontSize: '1.05rem', marginBottom: '0.5rem' }}>
          📝 LearnFlow AI Journal Prompt:
        </h4>
        <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.95rem', marginBottom: '1rem' }}>
          "Can you write a number between 100 and 200 and tell me its place value?"
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmitJournal}>
            <textarea
              rows="3"
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="e.g. 154 has 1 hundred, 5 tens, and 4 ones!"
              style={{
                width: '100%',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(15, 15, 45, 0.8)',
                color: '#ffffff',
                padding: '0.75rem',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
                marginBottom: '0.75rem',
                resize: 'none',
              }}
            />
            <button type="submit" disabled={!reflectionText.trim()} className="btn btn-primary" style={{ gap: '0.35rem' }}>
              <Send size={16} /> Submit Journal
            </button>
          </form>
        ) : (
          <div className="glass-card bounce-in" style={{ background: 'rgba(0, 230, 118, 0.15)', border: '1px solid #00e676', padding: '1rem' }}>
            <h5 className="font-display" style={{ color: '#00e676', marginBottom: '0.25rem' }}>Nova Robot Feedback:</h5>
            <p style={{ color: '#ffffff', fontSize: '0.95rem' }}>
              "Wonderful reflection! You clearly understand how hundreds, tens, and ones work!"
            </p>
          </div>
        )}
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <BadgePanel unlockedBadges={state.badges} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => alert('Certificate downloaded! Great job!')}
          className="btn btn-green btn-lg"
          style={{ gap: '0.5rem' }}
        >
          <Award size={20} /> Download Badge & Certificate
        </button>
      </div>
    </div>
  );
}
