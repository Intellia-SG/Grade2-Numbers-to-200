import React from 'react';

export default function BaseTenBlocks({ hundreds = 0, tens = 0, ones = 0, animated = false }) {
  const hundredWidth = 70;
  const hundredGap = 10;
  const tenWidth = 10;
  const tenGap = 4;
  const oneSize = 10;
  const oneGap = 4;

  const hWidth = hundreds * (hundredWidth + hundredGap);
  const tWidth = tens * (tenWidth + tenGap);
  const oWidth = ones * (oneSize + oneGap);

  const totalWidth = Math.max(340, 40 + hWidth + tWidth + oWidth);

  return (
    <div className="base-ten-blocks-wrapper" style={{ width: '100%', maxWidth: '440px', margin: '0 auto' }}>
      <svg
        viewBox={`0 0 ${totalWidth} 140`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', background: 'rgba(15, 15, 45, 0.8)', borderRadius: '1rem', padding: '10px', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {/* Hundreds Flats */}
        {Array.from({ length: hundreds }).map((_, i) => (
          <g key={`h-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${i * 100}ms` }}>
            <rect
              x={20 + i * (hundredWidth + hundredGap)}
              y={15}
              width={hundredWidth}
              height={hundredWidth}
              fill="var(--block-hundred)"
              stroke="#60a5fa"
              strokeWidth="2"
              rx="4"
            />
            {Array.from({ length: 9 }).map((_, g) => (
              <React.Fragment key={g}>
                <line
                  x1={20 + i * (hundredWidth + hundredGap) + (g + 1) * 7}
                  y1={15}
                  x2={20 + i * (hundredWidth + hundredGap) + (g + 1) * 7}
                  y2={15 + hundredWidth}
                  stroke="rgba(255,255,255,0.3)"
                />
                <line
                  x1={20 + i * (hundredWidth + hundredGap)}
                  y1={15 + (g + 1) * 7}
                  x2={20 + i * (hundredWidth + hundredGap) + hundredWidth}
                  y2={15 + (g + 1) * 7}
                  stroke="rgba(255,255,255,0.3)"
                />
              </React.Fragment>
            ))}
          </g>
        ))}

        {/* Tens Rods */}
        {Array.from({ length: tens }).map((_, i) => (
          <g key={`t-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${(hundreds + i) * 100}ms` }}>
            <rect
              x={25 + hWidth + i * (tenWidth + tenGap)}
              y={15}
              width={tenWidth}
              height={hundredWidth}
              fill="var(--block-ten)"
              stroke="#34d399"
              strokeWidth="1.5"
              rx="3"
            />
            {Array.from({ length: 9 }).map((_, g) => (
              <line
                key={g}
                x1={25 + hWidth + i * (tenWidth + tenGap)}
                y1={15 + (g + 1) * 7}
                x2={25 + hWidth + i * (tenWidth + tenGap) + tenWidth}
                y2={15 + (g + 1) * 7}
                stroke="rgba(255,255,255,0.4)"
              />
            ))}
          </g>
        ))}

        {/* Ones Cubes */}
        {Array.from({ length: ones }).map((_, i) => (
          <g key={`o-${i}`} className={animated ? 'block-pop' : ''} style={{ animationDelay: `${(hundreds + tens + i) * 100}ms` }}>
            <rect
              x={30 + hWidth + tWidth + (i % 5) * (oneSize + oneGap)}
              y={15 + Math.floor(i / 5) * (oneSize + oneGap)}
              width={oneSize}
              height={oneSize}
              fill="var(--block-one)"
              stroke="#fbbf24"
              strokeWidth="1.5"
              rx="2"
            />
          </g>
        ))}

        {/* Label summary */}
        <text
          x={totalWidth / 2}
          y="118"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#ffc107"
        >
          {hundreds > 0 ? `${hundreds} hundred${hundreds > 1 ? 's' : ''}, ` : ''}
          {tens} ten{tens !== 1 ? 's' : ''}, {ones} one{ones !== 1 ? 's' : ''}
        </text>
      </svg>
    </div>
  );
}
