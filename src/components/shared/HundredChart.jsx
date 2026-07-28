import React from 'react';

export default function HundredChart({ highlightedNumbers = [], activeRange = [1, 200], onCellTap }) {
  const cellSize = 34;
  const cols = 10;
  const totalRows = 20;

  return (
    <div className="hundred-chart-container" style={{ width: '100%', maxWidth: '440px', margin: '0 auto', overflowX: 'auto' }}>
      <svg
        viewBox={`0 0 ${cols * cellSize} ${totalRows * cellSize}`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', borderRadius: '1rem', background: 'rgba(15, 15, 45, 0.8)', padding: '6px', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {Array.from({ length: 200 }, (_, i) => i + 1).map((n) => {
          const row = Math.floor((n - 1) / cols);
          const col = (n - 1) % cols;
          const isHighlighted = highlightedNumbers.includes(n);
          const inRange = n >= activeRange[0] && n <= activeRange[1];

          return (
            <g
              key={n}
              onClick={() => inRange && onCellTap?.(n)}
              style={{ cursor: inRange && onCellTap ? 'pointer' : 'default' }}
            >
              <rect
                x={col * cellSize + 1}
                y={row * cellSize + 1}
                width={cellSize - 2}
                height={cellSize - 2}
                fill={isHighlighted ? '#ffc107' : inRange ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)'}
                stroke={isHighlighted ? '#ff9800' : 'rgba(255, 255, 255, 0.12)'}
                strokeWidth={isHighlighted ? '2' : '1'}
                rx="6"
              />
              <text
                x={col * cellSize + cellSize / 2}
                y={row * cellSize + cellSize / 2 + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isHighlighted ? '800' : '600'}
                fill={isHighlighted ? '#1a1a2e' : inRange ? '#ffffff' : 'rgba(255, 255, 255, 0.35)'}
              >
                {n}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
