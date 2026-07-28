import React from 'react';
import { CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react';
import Mascot from './Mascot.jsx';

export default function FeedbackOverlay({ isCorrect, explanation, xpEarned = 0, onContinue }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 10, 46, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        className={`glass-card ${isCorrect ? 'bounce-in' : 'shake-anim'}`}
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(22, 22, 80, 0.95)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          textAlign: 'center',
          border: `2px solid ${isCorrect ? '#00e676' : '#ef5350'}`,
          boxShadow: `0 0 30px ${isCorrect ? 'rgba(0, 230, 118, 0.3)' : 'rgba(239, 83, 80, 0.3)'}`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          {isCorrect ? (
            <div style={{ background: 'rgba(0, 230, 118, 0.2)', padding: '0.75rem', borderRadius: '50%', color: '#00e676' }}>
              <CheckCircle2 size={48} />
            </div>
          ) : (
            <div style={{ background: 'rgba(239, 83, 80, 0.2)', padding: '0.75rem', borderRadius: '50%', color: '#ef5350' }}>
              <XCircle size={48} />
            </div>
          )}
        </div>

        <h3 className="font-display" style={{ fontSize: '1.6rem', color: isCorrect ? '#00e676' : '#ff8a80', marginBottom: '0.5rem' }}>
          {isCorrect ? 'Super Job! 🎉' : 'Keep Going! 💪'}
        </h3>

        {isCorrect && xpEarned > 0 && (
          <div
            className="font-display"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(255, 193, 7, 0.2)',
              border: '1px solid #ffc107',
              color: '#ffc107',
              padding: '0.35rem 1rem',
              borderRadius: '9999px',
              fontWeight: '700',
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={18} fill="#ffc107" /> +{xpEarned} XP
          </div>
        )}

        {explanation && (
          <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
            {explanation}
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
          <Mascot mood={isCorrect ? 'celebrating' : 'encouraging'} size={60} />
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem', padding: '0.85rem' }}
        >
          Continue <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
