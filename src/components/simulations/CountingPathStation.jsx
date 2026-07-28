import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import Mascot from '../shared/Mascot.jsx';

export default function CountingPathStation({ simRound = 0, onCompleteRound, onStationComplete }) {
  const roundConfigs = [
    { title: 'Count by 1s', start: 76, step: 1, stones: [76, 77, 78, 79, 80] },
    { title: 'Count by 2s', start: 40, step: 2, stones: [40, 42, 44, 46, 48] },
    { title: 'Count by 5s', start: 110, step: 5, stones: [110, 115, 120, 125, 130] },
    { title: 'Count by 10s', start: 100, step: 10, stones: [100, 110, 120, 130, 140] },
  ];

  const config = roundConfigs[simRound % 4];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState('Tap the next stepping stone to hop across!');

  const isRoundDone = currentIdx >= config.stones.length - 1;

  const handleStoneTap = (stoneVal, stoneIdx) => {
    if (isRoundDone) return;

    if (stoneIdx === currentIdx + 1) {
      setCurrentIdx(stoneIdx);
      if (stoneIdx === config.stones.length - 1) {
        setFeedbackMsg(`YAY! You hopped all the way to ${stoneVal}! 🎉`);
      } else {
        setFeedbackMsg(`Great hop! Next hop is ${config.stones[stoneIdx + 1]}! 🐸`);
      }
    } else if (stoneIdx <= currentIdx) {
      setFeedbackMsg(`You already hopped on stone ${stoneVal}! Hop forward!`);
    } else {
      setFeedbackMsg(`Oops! Hop one stone at a time. Tap ${config.stones[currentIdx + 1]}!`);
    }
  };

  const handleNextRound = () => {
    setCurrentIdx(0);
    setFeedbackMsg('Tap the next stepping stone to hop across!');
    if (simRound < 3) {
      onCompleteRound();
    } else {
      onStationComplete();
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '660px', margin: '0 auto', textAlign: 'center', padding: '1.75rem' }}>
      {/* Station Title Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="topic-badge">
          🎮 STATION A — HOPSCOTCH RIVER (Round {simRound + 1}/4)
        </span>
        <span className="font-display" style={{ fontWeight: '900', color: '#ffc107', fontSize: '1.1rem' }}>
          {config.title}
        </span>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', marginBottom: '1.5rem', fontWeight: '700' }}>
        Help the frog hop across the river! Next target: <strong style={{ color: '#ffc107', fontSize: '1.3rem' }}>{config.stones[Math.min(currentIdx + 1, config.stones.length - 1)]}</strong>
      </p>

      {/* Interactive Hopscotch Stepping Stones Path */}
      <div
        style={{
          background: 'rgba(10, 15, 50, 0.85)',
          border: '1px solid rgba(124, 92, 191, 0.3)',
          borderRadius: '1.5rem',
          padding: '24px 16px',
          margin: '1.25rem 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* River Water Surface Background */}
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {config.stones.map((stoneVal, idx) => {
            const isHopped = idx <= currentIdx;
            const isCurrent = idx === currentIdx;
            const isNext = idx === currentIdx + 1;

            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => handleStoneTap(stoneVal, idx)}
                  className={`font-display ${isCurrent ? 'pulse-glow' : ''} ${isHopped ? 'bounce-in' : ''}`}
                  style={{
                    width: '82px',
                    height: '82px',
                    borderRadius: '50%',
                    background: isCurrent
                      ? 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)'
                      : isHopped
                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                      : isNext
                      ? 'rgba(255, 193, 7, 0.25)'
                      : 'rgba(255, 255, 255, 0.08)',
                    border: isCurrent
                      ? '3px solid #ffffff'
                      : isHopped
                      ? '3px solid #34d399'
                      : isNext
                      ? '2px stroke #ffc107'
                      : '2px stroke rgba(255,255,255,0.15)',
                    color: isCurrent ? '#111827' : '#ffffff',
                    fontSize: '1.45rem',
                    fontWeight: '900',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isCurrent ? '0 0 24px rgba(255, 193, 7, 0.6)' : isHopped ? '0 0 16px rgba(16, 185, 129, 0.4)' : 'none',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                  }}
                >
                  {isCurrent && <span style={{ fontSize: '1.2rem', marginTop: '-6px' }}>🐸</span>}
                  <span>{stoneVal}</span>
                  {isHopped && !isCurrent && <CheckCircle2 size={16} color="#ffffff" style={{ marginTop: '2px' }} />}
                </button>

                {idx < config.stones.length - 1 && (
                  <span style={{ fontSize: '1.4rem', color: idx < currentIdx ? '#10b981' : 'rgba(255,255,255,0.3)', fontWeight: '900' }}>
                    ➔
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mascot & Feedback Prompt */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginTop: '1.5rem' }}>
        <Mascot mood={isRoundDone ? 'celebrating' : 'happy'} size={48} message={feedbackMsg} />

        {isRoundDone && (
          <button type="button" onClick={handleNextRound} className="btn btn-primary btn-lg">
            {simRound < 3 ? 'Next Round 🐸' : 'Finish Station A ✨'} <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
