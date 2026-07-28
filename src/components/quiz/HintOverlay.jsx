import React from 'react';
import { Lightbulb } from 'lucide-react';
import BaseTenBlocks from '../shared/BaseTenBlocks.jsx';
import NumberLine from '../shared/NumberLine.jsx';

function renderFormattedText(text) {
  if (!text) return '';
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} style={{ color: '#ffc107', fontWeight: '900' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function HintOverlay({ hintsUsed = 0, hint1, hint2, explanation, visual, question }) {
  if (hintsUsed === 0) return null;

  return (
    <div
      className="glass-card bounce-in"
      style={{
        marginTop: '1rem',
        background: 'rgba(255, 193, 7, 0.1)',
        border: '1px solid rgba(255, 193, 7, 0.35)',
        borderRadius: '1rem',
        padding: '1rem',
        textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#ffc107', fontWeight: '700' }}>
        <Lightbulb size={20} /> Hint Level {hintsUsed}
      </div>

      {hintsUsed >= 1 && (
        <p style={{ color: '#ffe082', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
          💡 {renderFormattedText(hint1)}
        </p>
      )}

      {hintsUsed >= 2 && (
        <p style={{ color: '#ffd54f', fontSize: '0.95rem', fontWeight: '600' }}>
          🔍 {renderFormattedText(hint2)}
        </p>
      )}

      {hintsUsed >= 3 && explanation && (
        <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px dashed rgba(255,193,7,0.3)' }}>
          <p style={{ color: '#ffc107', fontSize: '0.95rem', fontWeight: '700' }}>
            📖 Explanation: {renderFormattedText(explanation)}
          </p>
        </div>
      )}

      {hintsUsed >= 1 && visual === 'baseTenBlocks' && question?.hundreds !== undefined && (
        <div style={{ marginTop: '0.75rem' }}>
          <BaseTenBlocks hundreds={question.hundreds} tens={question.tens} ones={question.ones} />
        </div>
      )}

      {hintsUsed >= 1 && visual === 'numberLine' && (
        <div style={{ marginTop: '0.75rem' }}>
          <NumberLine min={question.min || 0} max={question.max || 200} step={question.step || 10} markedValue={question.markedValue} />
        </div>
      )}
    </div>
  );
}
