import React from 'react';

export default function Mascot({ mood = 'idle', size = 80, message = null, showRobot = true }) {
  const getMoodColor = () => {
    switch (mood) {
      case 'happy':
      case 'celebrating':
        return '#10b981';
      case 'thinking':
      case 'curious':
        return '#ffc107';
      case 'encouraging':
        return '#3b82f6';
      default:
        return '#8b5cf6';
    }
  };

  return (
    <div className="mascot-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {showRobot && (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          className={mood === 'celebrating' ? 'celebrate-anim' : ''}
          style={{ flexShrink: 0 }}
        >
          {/* Antenna */}
          <line x1="50" y1="20" x2="50" y2="30" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="16" r="6" fill={getMoodColor()} />

          {/* Head */}
          <rect x="25" y="30" width="50" height="40" rx="12" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2.5" />

          {/* Eyes */}
          <circle cx="40" cy="48" r="5" fill="#ffffff" />
          <circle cx="60" cy="48" r="5" fill="#ffffff" />

          {/* Eye gleams */}
          <circle cx="42" cy="46" r="2" fill="#38bdf8" />
          <circle cx="62" cy="46" r="2" fill="#38bdf8" />

          {/* Mouth by mood */}
          {mood === 'happy' || mood === 'celebrating' ? (
            <path d="M 40 58 Q 50 68 60 58" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
          ) : mood === 'thinking' || mood === 'curious' ? (
            <circle cx="50" cy="60" r="3" fill="#ffc107" />
          ) : (
            <line x1="42" y1="60" x2="58" y2="60" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          )}

          {/* Cheeks */}
          <circle cx="34" cy="54" r="3" fill="#f43f5e" opacity="0.6" />
          <circle cx="66" cy="54" r="3" fill="#f43f5e" opacity="0.6" />

          {/* Body Base */}
          <rect x="35" y="72" width="30" height="18" rx="6" fill="#312e81" stroke="#8b5cf6" strokeWidth="2" />
        </svg>
      )}

      {message && (
        <div
          className="font-display bounce-in"
          style={{
            padding: '0.6rem 1.1rem',
            fontSize: '0.92rem',
            borderRadius: '1rem',
            background: 'rgba(19, 19, 65, 0.92)',
            color: '#ffffff',
            border: '1px solid rgba(124, 92, 191, 0.3)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
