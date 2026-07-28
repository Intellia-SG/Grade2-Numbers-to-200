import React from 'react';

export default function BalanceScale({ left = 100, right = 100, showTilt = false }) {
  const diff = typeof left === 'number' && typeof right === 'number' ? left - right : 0;
  const tiltDeg = showTilt ? Math.max(-14, Math.min(14, -diff / 4)) : 0;

  return (
    <div className="balance-scale-wrapper" style={{ width: '100%', maxWidth: '360px', margin: '0 auto' }}>
      <svg
        viewBox="0 0 320 180"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', background: 'rgba(15, 15, 45, 0.8)', borderRadius: '1.25rem', padding: '10px', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <line x1="160" y1="50" x2="160" y2="140" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
        <polygon points="135,145 185,145 160,120" fill="#cbd5e1" />

        <g style={{ transform: `rotate(${tiltDeg}deg)`, transformOrigin: '160px 50px', transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
          <line x1="40" y1="50" x2="280" y2="50" stroke="#ffc107" strokeWidth="5" strokeLinecap="round" />
          
          {/* Left Pan */}
          <line x1="60" y1="50" x2="60" y2="85" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 30 85 Q 60 100 90 85 Z" fill="rgba(96, 165, 250, 0.4)" stroke="#60a5fa" strokeWidth="2" />
          <rect x="35" y="55" width="50" height="26" rx="6" fill="#1e1b4b" stroke="rgba(255,255,255,0.2)" />
          <text x="60" y="73" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffc107">
            {left}
          </text>

          {/* Right Pan */}
          <line x1="260" y1="50" x2="260" y2="85" stroke="#94a3b8" strokeWidth="2" />
          <path d="M 230 85 Q 260 100 290 85 Z" fill="rgba(96, 165, 250, 0.4)" stroke="#60a5fa" strokeWidth="2" />
          <rect x="235" y="55" width="50" height="26" rx="6" fill="#1e1b4b" stroke="rgba(255,255,255,0.2)" />
          <text x="260" y="73" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffc107">
            {right}
          </text>
        </g>
      </svg>
    </div>
  );
}
