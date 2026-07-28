import React, { useState } from 'react';
import BaseTenBlocks from '../shared/BaseTenBlocks.jsx';
import NumberLine from '../shared/NumberLine.jsx';
import BalanceScale from '../shared/BalanceScale.jsx';
import { Delete, Check } from 'lucide-react';

function renderFormattedText(text) {
  if (!text) return '';
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} style={{ color: '#ffc107', fontWeight: '900' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function QuestionRenderer({ question, onAnswer }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [typedValue, setTypedValue] = useState('');

  if (!question) return null;

  const handleSelect = (option) => {
    setSelectedOption(option);
    onAnswer(option);
  };

  const handleDigit = (digit) => {
    if (typedValue.length < 3) {
      setTypedValue(typedValue + digit);
    }
  };

  const handleBackspace = () => {
    setTypedValue(typedValue.slice(0, -1));
  };

  const handlePadSubmit = () => {
    if (typedValue) {
      onAnswer(Number(typedValue));
      setTypedValue('');
    }
  };

  return (
    <div className="question-renderer" style={{ width: '100%' }}>
      {/* Question Text with formatted bold keywords */}
      <h3
        className="font-display"
        style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '1.25rem', lineHeight: '1.4', textAlign: 'center' }}
      >
        {renderFormattedText(question.questionText)}
      </h3>

      {/* Visual Component Render */}
      <div style={{ marginBottom: '1.5rem' }}>
        {question.visual === 'baseTenBlocks' && (
          <BaseTenBlocks hundreds={question.hundreds} tens={question.tens} ones={question.ones} animated={true} />
        )}

        {question.visual === 'numberLine' && (
          <NumberLine
            min={question.min}
            max={question.max}
            step={question.step}
            markedValue={question.markedValue}
          />
        )}

        {question.visual === 'balanceScale' && (
          <BalanceScale left={question.val1} right={question.val2} />
        )}

        {question.visual === 'sequenceStrip' && question.displaySeq && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
            {question.displaySeq.map((item, idx) => (
              <div
                key={idx}
                className="font-display glass-card"
                style={{
                  fontSize: '1.4rem',
                  fontWeight: '800',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '1rem',
                  background: item === '?' ? 'rgba(255, 193, 7, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                  borderColor: item === '?' ? '#ffc107' : 'rgba(255, 255, 255, 0.15)',
                  color: item === '?' ? '#ffc107' : '#ffffff',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MCQ Options Grid */}
      {question.options && question.options.length > 0 ? (
        <div className="options-grid">
          {question.options.map((opt, i) => {
            const isSel = selectedOption === opt;
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelect(opt)}
                className={`option-btn ${isSel ? 'selected' : ''}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '1rem', color: '#ffc107', textAlign: 'center' }}>
            {typedValue || '___'}
          </div>
          <div className="number-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button key={n} type="button" onClick={() => handleDigit(String(n))} className="num-key">
                {n}
              </button>
            ))}
            <button type="button" onClick={handleBackspace} className="num-key delete">
              <Delete size={20} />
            </button>
            <button type="button" onClick={() => handleDigit('0')} className="num-key">
              0
            </button>
            <button type="button" onClick={handlePadSubmit} disabled={!typedValue} className="num-key submit">
              <Check size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
