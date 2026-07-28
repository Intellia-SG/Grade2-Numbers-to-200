import React from 'react';
import { BADGES } from '../../utils/badgeEngine.js';
import { Award, Lock } from 'lucide-react';

export default function BadgePanel({ unlockedBadges = [] }) {
  return (
    <div className="glass-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
      <h3 className="font-display" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', color: '#ffc107', marginBottom: '1rem' }}>
        <Award size={22} color="#ffc107" /> Achievements & Badges ({unlockedBadges.length}/{BADGES.length})
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.75rem' }}>
        {BADGES.map((b) => {
          const isUnlocked = unlockedBadges.includes(b.id);
          return (
            <div
              key={b.id}
              className="glass-card"
              style={{
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 0.5rem',
                textAlign: 'center',
                background: isUnlocked ? 'rgba(255, 193, 7, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                borderColor: isUnlocked ? '#ffc107' : 'rgba(255, 255, 255, 0.1)',
                opacity: isUnlocked ? 1 : 0.5,
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>
                {isUnlocked ? b.icon : <Lock size={24} color="rgba(255,255,255,0.4)" />}
              </div>
              <h4 className="font-display" style={{ fontSize: '0.82rem', fontWeight: '700', color: isUnlocked ? '#ffc107' : '#ffffff', marginBottom: '0.25rem' }}>
                {b.label}
              </h4>
              <p style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.2' }}>
                {b.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
