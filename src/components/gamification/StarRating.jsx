import React from 'react';
import { Star } from 'lucide-react';
import { calcStars } from '../../utils/scoring.js';

export default function StarRating({ score = 0, total = 10, size = 18 }) {
  const stars = score !== null ? calcStars(score, total) : 0;

  return (
    <div style={{ display: 'inline-flex', gap: '0.15rem', alignItems: 'center' }}>
      {[1, 2, 3].map((st) => (
        <Star
          key={st}
          size={size}
          fill={st <= stars ? '#f59e0b' : '#e2e8f0'}
          color={st <= stars ? '#d97706' : '#cbd5e1'}
        />
      ))}
    </div>
  );
}
