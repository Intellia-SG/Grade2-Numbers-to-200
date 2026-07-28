import React from 'react';
import { Flame } from 'lucide-react';

export default function StreakCounter({ streak = 0 }) {
  return (
    <div
      className="hud-item font-display"
      style={{
        borderColor: streak >= 5 ? '#ef5350' : 'rgba(255,255,255,0.1)',
        color: streak >= 5 ? '#ef5350' : 'rgba(255,255,255,0.85)',
        fontWeight: '800',
      }}
    >
      <Flame size={16} fill={streak > 0 ? '#ef5350' : 'none'} color={streak > 0 ? '#ef5350' : '#94a3b8'} className={streak >= 5 ? 'celebrate-anim' : ''} />
      <span>{streak} 🔥</span>
    </div>
  );
}
