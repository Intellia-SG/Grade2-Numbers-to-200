import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot.jsx';
import { ArrowRight, RefreshCw, Check } from 'lucide-react';
import { shuffleArray } from '../../utils/shuffle.js';

export default function LineThemUpStation({ simRound = 0, onCompleteRound, onStationComplete }) {
  const roundConfigs = [
    { values: [42, 87, 135], isAscending: true, direction: 'Smallest ➔ Greatest ➡️' },
    { values: [180, 142, 95], isAscending: false, direction: 'Greatest ➔ Smallest ⬅️' },
    { values: [34, 89, 112, 167], isAscending: true, direction: 'Smallest ➔ Greatest ➡️' },
  ];

  const config = roundConfigs[simRound % roundConfigs.length];

  const [pool, setPool] = useState([]);
  const [track, setTrack] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('Tap number cards to load them into the train cars!');

  // Reset state whenever simRound changes
  useEffect(() => {
    const currentConfig = roundConfigs[simRound % roundConfigs.length];
    setPool(shuffleArray([...currentConfig.values]));
    setTrack(Array(currentConfig.values.length).fill(null));
    setIsSuccess(false);
    setFeedbackMsg('Tap number cards to load them into the train cars!');
  }, [simRound]);

  const handleCardTap = (num) => {
    if (isSuccess) return;
    const emptyIdx = track.findIndex((slot) => slot === null);
    if (emptyIdx !== -1) {
      const newTrack = [...track];
      newTrack[emptyIdx] = num;
      setTrack(newTrack);
      setPool(pool.filter((n) => n !== num));
    }
  };

  const handleSlotTap = (index) => {
    if (isSuccess) return;
    const num = track[index];
    if (num !== null) {
      const newTrack = [...track];
      newTrack[index] = null;
      setTrack(newTrack);
      setPool([...pool, num]);
    }
  };

  const handleCheck = () => {
    const isAsc = config.isAscending;
    const sorted = [...config.values].sort((a, b) => (isAsc ? a - b : b - a));

    const matches = track.every((val, i) => Number(val) === Number(sorted[i]));

    if (matches) {
      setIsSuccess(true);
      setFeedbackMsg('CHOO CHOO! 🚂 Perfect train order! All cars loaded! 🎉');
    } else {
      setIsSuccess(false);
      setFeedbackMsg(`Try again! Order cars from ${isAsc ? 'smallest to greatest' : 'greatest to smallest'}.`);
    }
  };

  const handleShufflePool = () => {
    setPool(shuffleArray([...pool]));
  };

  const handleNext = () => {
    if (simRound < 2) {
      onCompleteRound();
    } else {
      onStationComplete();
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '660px', margin: '0 auto', textAlign: 'center', padding: '1.75rem' }}>
      {/* Station Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="topic-badge">
          🚂 STATION D — NUMBER TRAIN (Round {simRound + 1}/3)
        </span>
        <button type="button" onClick={handleShufflePool} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.82rem' }}>
          <RefreshCw size={14} /> Mix Cards
        </button>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', marginBottom: '1.25rem', fontWeight: '700' }}>
        Load train cars in order: <strong style={{ color: '#ffc107', fontSize: '1.15rem' }}>{config.direction}</strong>
      </p>

      {/* Number Card Pool */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '1.5rem', minHeight: '64px' }}>
        {pool.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleCardTap(num)}
            className="option-btn font-display bounce-in"
            style={{
              fontSize: '1.5rem',
              fontWeight: '900',
              padding: '12px 22px',
              color: '#ffc107',
              borderColor: '#ffc107',
              background: 'rgba(255, 193, 7, 0.15)',
              boxShadow: '0 4px 16px rgba(255, 193, 7, 0.25)',
              borderRadius: '1.25rem',
            }}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Train Express Track */}
      <div
        style={{
          background: 'rgba(10, 10, 45, 0.85)',
          padding: '18px 12px',
          borderRadius: '1.5rem',
          border: '1px solid rgba(124, 92, 191, 0.3)',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '2.4rem' }}>🚂</span>
        {track.map((val, idx) => (
          <div
            key={idx}
            onClick={() => handleSlotTap(idx)}
            className={`font-display ${val !== null ? 'bounce-in' : ''}`}
            style={{
              minWidth: '72px',
              height: '72px',
              borderRadius: '1rem',
              border: val !== null ? '3px solid #10b981' : '2px dashed rgba(255,255,255,0.2)',
              background: val !== null ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.04)',
              color: val !== null ? '#ffffff' : 'rgba(255,255,255,0.4)',
              fontSize: '1.5rem',
              fontWeight: '900',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: val !== null ? 'pointer' : 'default',
              boxShadow: val !== null ? '0 0 16px rgba(16, 185, 129, 0.4)' : 'none',
            }}
          >
            {val !== null ? val : <span style={{ fontSize: '0.75rem' }}>Car {idx + 1}</span>}
          </div>
        ))}
      </div>

      {/* Mascot & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <Mascot mood={isSuccess ? 'celebrating' : 'happy'} size={48} message={feedbackMsg} />

        {!isSuccess ? (
          <button
            type="button"
            onClick={handleCheck}
            disabled={track.includes(null)}
            className="btn btn-primary btn-lg"
            style={{ opacity: track.includes(null) ? 0.5 : 1 }}
          >
            <Check size={20} /> Check Train Order
          </button>
        ) : (
          <button type="button" onClick={handleNext} className="btn btn-primary btn-lg">
            {simRound < 2 ? 'Next Train 🚂' : 'Finish Station D ✨'} <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
