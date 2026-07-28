import React from 'react';
import StarRating from './StarRating.jsx';
import { Lock } from 'lucide-react';
import { canUnlockWorld } from '../../utils/scoring.js';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld }) {
  const worldThemes = [
    { title: 'Sunny Playground', color: '#66bb6a' },
    { title: 'Toy Store Adventure', color: '#5c6bc0' },
    { title: 'Neighborhood Bakery', color: '#29b6f6' },
    { title: 'School Fair', color: '#ff6f61' },
    { title: 'City Library', color: '#ffa726' },
    { title: 'Amusement Park', color: '#ec407a' },
    { title: 'Mountain Trail', color: '#c0ca33' },
    { title: 'Ocean Voyage', color: '#ab47bc' },
    { title: 'Starlight Bridge', color: '#283593' },
    { title: 'Number Palace', color: '#00bcd4' },
  ];

  return (
    <div style={{ width: '100%', maxWidth: '680px', margin: '0 auto' }}>
      <h3 className="font-display" style={{ fontSize: '1.25rem', color: '#ffc107', marginBottom: '1rem', textAlign: 'center' }}>
        🗺️ Select a World (10 Worlds — 100 Questions)
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.85rem' }}>
        {worldThemes.map((w, idx) => {
          const score = worldScores[idx];
          const isUnlocked = idx === 0 || canUnlockWorld(worldScores[idx - 1]);
          const isCurrent = currentWorld === idx;

          return (
            <div
              key={idx}
              onClick={() => isUnlocked && onSelectWorld(idx)}
              className={`glass-card ${isCurrent ? 'pulse-glow' : ''}`}
              style={{
                borderRadius: 'var(--radius-md)',
                padding: '1rem 0.75rem',
                textAlign: 'center',
                background: isUnlocked ? 'rgba(22, 22, 80, 0.85)' : 'rgba(15, 15, 45, 0.5)',
                border: isCurrent ? '2px solid #ffc107' : isUnlocked ? `1px solid ${w.color}` : '1px solid rgba(255,255,255,0.08)',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                opacity: isUnlocked ? 1 : 0.45,
                boxShadow: isCurrent ? '0 0 20px rgba(255, 193, 7, 0.4)' : 'none',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: w.color, marginBottom: '0.2rem' }}>
                WORLD {idx + 1}
              </div>
              <h4 className="font-display" style={{ fontSize: '0.92rem', fontWeight: '700', color: '#ffffff', marginBottom: '0.5rem', lineHeight: '1.2' }}>
                {w.title}
              </h4>

              {isUnlocked ? (
                <div>
                  <StarRating score={score} size={15} />
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'rgba(255,255,255,0.7)', marginTop: '0.35rem' }}>
                    {score !== null ? `${score}/10` : 'Not Started'}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem 0' }}>
                  <Lock size={20} color="rgba(255,255,255,0.4)" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
