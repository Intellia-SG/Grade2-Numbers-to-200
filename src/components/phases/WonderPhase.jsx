import React, { useState, useEffect } from 'react';
import { ArrowRight, HelpCircle, Sparkles, CheckCircle2, Trophy } from 'lucide-react';
import { getWonderNarration } from '../../utils/narration.js';

export default function WonderPhase({ audioEnabled = true, narrate, onCompletePhase }) {
  const [userGuess, setUserGuess] = useState(null);

  useEffect(() => {
    if (audioEnabled) {
      narrate(getWonderNarration(), audioEnabled);
    }
  }, [audioEnabled, narrate]);

  const handleGuess = (guess) => {
    setUserGuess(guess);
  };

  return (
    <div
      className="glass-card bounce-in"
      style={{
        maxWidth: '720px',
        margin: '0.75rem auto 1.5rem',
        textAlign: 'center',
        padding: '2rem 1.75rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating Animated Background Particle Badges */}
      <div className="wonder-floating-icon" style={{ position: 'absolute', top: '16px', left: '20px', fontSize: '1.5rem', opacity: 0.25, pointerEvents: 'none' }}>
        🔮
      </div>
      <div className="wonder-floating-icon" style={{ position: 'absolute', top: '30px', right: '30px', fontSize: '1.6rem', opacity: 0.25, animationDelay: '1s', pointerEvents: 'none' }}>
        ⭐
      </div>
      <div className="wonder-floating-icon" style={{ position: 'absolute', bottom: '40px', left: '30px', fontSize: '1.5rem', opacity: 0.25, animationDelay: '2s', pointerEvents: 'none' }}>
        🎈
      </div>
      <div className="wonder-floating-icon" style={{ position: 'absolute', bottom: '24px', right: '24px', fontSize: '1.6rem', opacity: 0.25, animationDelay: '1.5s', pointerEvents: 'none' }}>
        🔢
      </div>

      {/* Top Header Topic Badge */}
      <div
        className="topic-badge font-display"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 16px',
          fontSize: '0.85rem',
          fontWeight: '800',
          color: '#ffc107',
          background: 'rgba(255, 193, 7, 0.15)',
          border: '1px solid rgba(255, 193, 7, 0.35)',
          borderRadius: '9999px',
          marginBottom: '1rem',
          backdropFilter: 'blur(8px)',
        }}
      >
        <HelpCircle size={15} /> PHASE 1 — WONDER
      </div>

      {/* Main Title */}
      <h2
        className="font-display"
        style={{
          fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
          fontWeight: '900',
          color: '#ffffff',
          marginBottom: '0.75rem',
          lineHeight: '1.2',
        }}
      >
        The School Fair Curiosity Hook 🎈
      </h2>

      {/* Subtitle hook description */}
      <p
        style={{
          fontSize: '1.05rem',
          color: 'rgba(255, 255, 255, 0.88)',
          lineHeight: '1.65',
          maxWidth: '600px',
          margin: '0 auto 1.5rem',
          fontWeight: '600',
        }}
      >
        <strong style={{ color: '#60a5fa' }}>Leo</strong> counted <strong>187 marbles</strong> at the school fair! His friend <strong style={{ color: '#34d399' }}>Sarah</strong> says she has <strong>142 stickers</strong>. How can we tell who really has more without counting one by one?
      </p>

      {/* Main Duel Contestant Cards Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: '1rem',
          alignItems: 'center',
          margin: '1.5rem 0',
        }}
      >
        {/* Leo's Card */}
        <div
          className="glass-card wonder-card-blue"
          style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: '2px solid rgba(96, 165, 250, 0.5)',
            borderRadius: '20px',
            padding: '1.25rem 1rem',
            textAlign: 'center',
            cursor: 'pointer',
          }}
          onClick={() => handleGuess('Leo')}
        >
          <div style={{ fontSize: '2.4rem', marginBottom: '4px' }}>🔮</div>
          <div
            className="font-display"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.2rem)',
              fontWeight: '900',
              color: '#60a5fa',
              textShadow: '0 0 18px rgba(96, 165, 250, 0.4)',
              lineHeight: '1',
              marginBottom: '4px',
            }}
          >
            187
          </div>
          <div className="font-display" style={{ fontSize: '0.9rem', color: '#ffffff', fontWeight: '800', marginBottom: '6px' }}>
            Leo's Marbles 🏺
          </div>
          <div
            style={{
              fontSize: '0.72rem',
              color: 'rgba(96, 165, 250, 0.9)',
              background: 'rgba(96, 165, 250, 0.12)',
              borderRadius: '8px',
              padding: '3px 8px',
              fontWeight: '700',
              display: 'inline-block',
            }}
          >
            1 Hundred | 8 Tens | 7 Ones
          </div>
        </div>

        {/* Pulsing VS Scale Badge */}
        <div
          className="wonder-vs-badge font-display"
          style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
            color: '#111827',
            fontWeight: '900',
            fontSize: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 24px rgba(255, 193, 7, 0.5)',
            zIndex: 2,
          }}
        >
          VS
        </div>

        {/* Sarah's Card */}
        <div
          className="glass-card wonder-card-green"
          style={{
            background: 'rgba(15, 23, 42, 0.85)',
            border: '2px solid rgba(52, 211, 153, 0.5)',
            borderRadius: '20px',
            padding: '1.25rem 1rem',
            textAlign: 'center',
            cursor: 'pointer',
          }}
          onClick={() => handleGuess('Sarah')}
        >
          <div style={{ fontSize: '2.4rem', marginBottom: '4px' }}>⭐</div>
          <div
            className="font-display"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.2rem)',
              fontWeight: '900',
              color: '#34d399',
              textShadow: '0 0 18px rgba(52, 211, 153, 0.4)',
              lineHeight: '1',
              marginBottom: '4px',
            }}
          >
            142
          </div>
          <div className="font-display" style={{ fontSize: '0.9rem', color: '#ffffff', fontWeight: '800', marginBottom: '6px' }}>
            Sarah's Stickers 🏷️
          </div>
          <div
            style={{
              fontSize: '0.72rem',
              color: 'rgba(52, 211, 153, 0.9)',
              background: 'rgba(52, 211, 153, 0.12)',
              borderRadius: '8px',
              padding: '3px 8px',
              fontWeight: '700',
              display: 'inline-block',
            }}
          >
            1 Hundred | 4 Tens | 2 Ones
          </div>
        </div>
      </div>

      {/* Interactive Guess Buttons Prompt */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div
          className="font-display"
          style={{ fontSize: '0.95rem', fontWeight: '800', color: '#ffc107', marginBottom: '10px' }}
        >
          🤔 Make Your Prediction: Who has MORE?
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => handleGuess('Leo')}
            className={`btn font-display ${userGuess === 'Leo' ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              borderRadius: '9999px',
              padding: '10px 22px',
              fontSize: '0.95rem',
              fontWeight: '800',
              borderColor: userGuess === 'Leo' ? '#ffc107' : 'rgba(96, 165, 250, 0.4)',
            }}
          >
            🔮 Leo (187)
          </button>

          <button
            type="button"
            onClick={() => handleGuess('Sarah')}
            className={`btn font-display ${userGuess === 'Sarah' ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              borderRadius: '9999px',
              padding: '10px 22px',
              fontSize: '0.95rem',
              fontWeight: '800',
              borderColor: userGuess === 'Sarah' ? '#ffc107' : 'rgba(52, 211, 153, 0.4)',
            }}
          >
            ⭐ Sarah (142)
          </button>
        </div>
      </div>

      {/* Interactive Reveal Prediction Feedback Box */}
      {userGuess && (
        <div
          className="glass-card bounce-in"
          style={{
            background: 'rgba(255, 193, 7, 0.12)',
            border: '2px solid #ffc107',
            borderRadius: '16px',
            padding: '14px 20px',
            marginBottom: '1.5rem',
            textAlign: 'left',
            boxShadow: '0 6px 20px rgba(255, 193, 7, 0.2)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffc107', fontWeight: '800', fontSize: '1rem', marginBottom: '4px' }}>
            <Sparkles size={18} /> {userGuess === 'Leo' ? 'Spot On! Excellent Guess!' : "Great Try! Let's check place values:"}
          </div>
          <div style={{ fontSize: '0.92rem', color: '#ffffff', lineHeight: '1.5', fontWeight: '700' }}>
            Both numbers have <strong>1 hundred</strong>. But <strong>187 has 8 tens</strong>, while <strong>142 has 4 tens</strong>! Since <strong>8 tens &gt; 4 tens</strong>, <strong>187 &gt; 142</strong>! 🏆
          </div>
        </div>
      )}

      {/* Character Dialogue Speech Bubble */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(15, 15, 55, 0.9)',
          border: '1px solid rgba(124, 92, 191, 0.3)',
          borderRadius: '16px',
          padding: '12px 18px',
          marginBottom: '1.5rem',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'rgba(124, 92, 191, 0.25)',
            border: '1px solid rgba(124, 92, 191, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            flexShrink: 0,
          }}
        >
          👦
        </div>
        <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.92)', fontWeight: '700', lineHeight: '1.4' }}>
          <strong>Leo says:</strong> "Building numbers with place-value blocks makes comparing numbers super easy! Let's explore the story to see how!"
        </div>
      </div>

      {/* Action Footer Navigation Button */}
      <button
        type="button"
        onClick={onCompletePhase}
        className="btn font-display"
        style={{
          background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
          color: '#111827',
          fontWeight: '900',
          fontSize: '1.15rem',
          padding: '14px 34px',
          borderRadius: '9999px',
          border: 'none',
          boxShadow: '0 0 24px rgba(255, 193, 7, 0.4)',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.2s ease',
        }}
      >
        Explore Story Phase <ArrowRight size={20} />
      </button>
    </div>
  );
}
