import React from 'react';

export default function NumberLine({ min = 0, max = 200, step = 10, markedValue = null, missingValue = null, onSelect }) {
  const width = 560;
  const padding = 40;
  const count = Math.floor((max - min) / step);

  const scale = (val) => padding + ((val - min) / (max - min)) * (width - 2 * padding);
  const ticks = Array.from({ length: count + 1 }, (_, i) => min + i * step);

  return (
    <div className="number-line-container" style={{ width: '100%', maxWidth: '580px', margin: '0 auto', overflowX: 'auto' }}>
      <svg
        viewBox={`0 0 ${width} 90`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', background: 'rgba(15, 15, 45, 0.8)', borderRadius: '1rem', padding: '10px', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        <line x1={padding} y1="45" x2={width - padding} y2="45" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        
        {ticks.map((val) => {
          const x = scale(val);
          const isMissing = missingValue === val;
          return (
            <g key={val}>
              <line x1={x} y1="37" x2={x} y2="53" stroke="#94a3b8" strokeWidth="2" />
              {isMissing ? (
                <circle
                  cx={x}
                  cy="45"
                  r="12"
                  fill="rgba(239, 83, 80, 0.4)"
                  stroke="#ef5350"
                  strokeWidth="2"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onSelect?.(val)}
                />
              ) : (
                <text x={x} y="72" fontSize="12" fontWeight="600" fill="#ffffff" textAnchor="middle">
                  {val}
                </text>
              )}
            </g>
          );
        })}

        {markedValue !== null && (
          <g style={{ transform: `translate(${scale(markedValue)}px, 22px)` }}>
            <polygon points="0,-12 4,-3 12,-3 5,2 8,10 0,5 -8,10 -5,2 -12,-3 -4,-3" fill="#ffc107" stroke="#ff9800" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}
