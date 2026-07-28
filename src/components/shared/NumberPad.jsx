import React from 'react';
import { Delete, Check } from 'lucide-react';

export default function NumberPad({ value = '', onChange, onSubmit, maxLen = 3 }) {
  const handleDigit = (digit) => {
    if (value.length < maxLen) {
      onChange(value + digit);
    }
  };

  const handleBackspace = () => {
    onChange(value.slice(0, -1));
  };

  return (
    <div className="number-pad" style={{ maxWidth: '280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => handleDigit(String(num))}
          className="card font-display"
          style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            padding: '0.75rem',
            textAlign: 'center',
            border: '2px solid #e2e8f0',
            cursor: 'pointer',
            background: 'white',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
          }}
        >
          {num}
        </button>
      ))}

      <button
        type="button"
        onClick={handleBackspace}
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px solid #fed7aa',
          background: '#fff7ed',
          color: '#c2410c',
          cursor: 'pointer',
        }}
      >
        <Delete size={22} />
      </button>

      <button
        type="button"
        onClick={() => handleDigit('0')}
        className="card font-display"
        style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          padding: '0.75rem',
          textAlign: 'center',
          border: '2px solid #e2e8f0',
          cursor: 'pointer',
          background: 'white',
        }}
      >
        0
      </button>

      <button
        type="button"
        onClick={onSubmit}
        disabled={!value}
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background: value ? 'linear-gradient(180deg, #10b981 0%, #059669 100%)' : '#e2e8f0',
          color: 'white',
          cursor: value ? 'pointer' : 'not-allowed',
        }}
      >
        <Check size={26} />
      </button>
    </div>
  );
}
