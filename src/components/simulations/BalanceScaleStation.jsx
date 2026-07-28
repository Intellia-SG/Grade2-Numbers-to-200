import React, { useState } from 'react';
import BalanceScale from '../shared/BalanceScale.jsx';
import Mascot from '../shared/Mascot.jsx';
import { ArrowRight, Eye } from 'lucide-react';

export default function BalanceScaleStation({ simRound = 0, onCompleteRound, onStationComplete }) {
  const roundPairs = [
    { left: 84, right: 156, correct: '<', label: '84 is LESS THAN 156' },
    { left: 142, right: 168, correct: '<', label: '142 is LESS THAN 168' },
    { left: 173, right: 173, correct: '=', label: '173 is EQUAL TO 173' },
    { left: 189, right: 176, correct: '>', label: '189 is GREATER THAN 176' },
  ];

  const current = roundPairs[simRound % 4];

  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('Which symbol balances the see-saw scale?');

  const handleSelectSymbol = (symbol) => {
    setSelectedSymbol(symbol);
    if (symbol === current.correct) {
      setIsSuccess(true);
      setFeedbackMsg(`BINGO! ${current.left} ${symbol} ${current.right}! Perfect comparison! 🎉`);
    } else {
      setIsSuccess(false);
      setFeedbackMsg(`Try again! Look at the hundreds and tens digits of ${current.left} and ${current.right}.`);
    }
  };

  const handleNext = () => {
    setSelectedSymbol(null);
    setShowBreakdown(false);
    setIsSuccess(false);
    setFeedbackMsg('Which symbol balances the see-saw scale?');

    if (simRound < 3) {
      onCompleteRound();
    } else {
      onStationComplete();
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '660px', margin: '0 auto', textAlign: 'center', padding: '1.75rem' }}>
      {/* Station Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="topic-badge">
          ⚖️ STATION C — SEE-SAW SCALE (Round {simRound + 1}/4)
        </span>
        <button
          type="button"
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="btn btn-secondary"
          style={{ fontSize: '0.82rem', padding: '4px 10px' }}
        >
          <Eye size={14} /> {showBreakdown ? 'Hide Breakdown' : 'Show Breakdown'}
        </button>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', marginBottom: '1rem', fontWeight: '700' }}>
        Compare <strong style={{ color: '#60a5fa', fontSize: '1.3rem' }}>{current.left}</strong> and <strong style={{ color: '#ffc107', fontSize: '1.3rem' }}>{current.right}</strong>!
      </p>

      {/* SVG See-Saw Scale */}
      <BalanceScale left={current.left} right={current.right} showTilt={isSuccess || !!selectedSymbol} />

      {/* Symbol Choice Cards with Kid-Friendly Labels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', margin: '1.25rem 0' }}>
        {[
          { symbol: '>', label: 'Greater Than ( > )' },
          { symbol: '<', label: 'Less Than ( < )' },
          { symbol: '=', label: 'Equal To ( = )' },
        ].map((item) => {
          const isSelected = selectedSymbol === item.symbol;
          const isCorrect = isSuccess && isSelected;

          return (
            <button
              key={item.symbol}
              type="button"
              onClick={() => handleSelectSymbol(item.symbol)}
              className="option-btn font-display"
              style={{
                fontSize: '1.6rem',
                fontWeight: '900',
                padding: '16px 12px',
                borderRadius: '1.25rem',
                borderColor: isSelected ? (isCorrect ? '#10b981' : '#ffc107') : 'rgba(124, 92, 191, 0.25)',
                background: isSelected ? (isCorrect ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 193, 7, 0.25)') : 'rgba(255,255,255,0.05)',
                color: isSelected ? (isCorrect ? '#34d399' : '#ffc107') : '#ffffff',
                boxShadow: isSelected ? '0 0 20px rgba(255, 193, 7, 0.4)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span>{item.symbol}</span>
              <span style={{ fontSize: '0.72rem', fontWeight: '800', opacity: 0.85 }}>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mascot & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginTop: '1.5rem' }}>
        <Mascot mood={isSuccess ? 'celebrating' : 'happy'} size={48} message={feedbackMsg} />

        {isSuccess && (
          <button type="button" onClick={handleNext} className="btn btn-primary btn-lg">
            {simRound < 3 ? 'Next Round ⚖️' : 'Finish Station C ✨'} <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
