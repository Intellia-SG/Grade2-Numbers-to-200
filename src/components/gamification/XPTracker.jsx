import React from 'react';
import { Zap } from 'lucide-react';

export default function XPTracker({ xp = 0 }) {
  return (
    <div className="hud-item font-display" style={{ borderColor: 'rgba(255,193,7,0.4)', color: '#ffc107', fontWeight: '800' }}>
      <Zap size={16} fill="#ffc107" color="#ffc107" />
      <span>{xp} XP</span>
    </div>
  );
}
