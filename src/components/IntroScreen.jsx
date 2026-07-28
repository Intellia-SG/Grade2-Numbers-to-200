import React from 'react';

export default function IntroScreen({ onStartLesson }) {
  const stageCards = [
    { icon: '🤔', title: 'Wonder', desc: 'A math mystery!' },
    { icon: '📖', title: 'Story', desc: 'The school fair count' },
    { icon: '🧪', title: 'Simulate', desc: '4 Station Sandbox' },
    { icon: '🎮', title: 'Practice', desc: '100 challenges' },
    { icon: '📓', title: 'Reflect', desc: 'Quiz & review' },
  ];

  const pillBadges = [
    { icon: '🎯', text: '100 Questions' },
    { icon: '🔢', text: 'Numbers to 200' },
    { icon: '🏆', text: 'Badges & XP' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 120px)',
        textAlign: 'center',
        padding: '20px 16px',
        maxWidth: '860px',
        margin: '0 auto',
        zIndex: 10,
        position: 'relative',
      }}
    >
      {/* Top Pill Badge */}
      <div
        className="font-display"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.82rem',
          fontWeight: '800',
          color: '#a78bfa',
          background: 'rgba(124, 92, 191, 0.18)',
          border: '1px solid rgba(124, 92, 191, 0.35)',
          borderRadius: '9999px',
          padding: '5px 16px',
          marginBottom: '14px',
          backdropFilter: 'blur(8px)',
        }}
      >
        ✨ Grade 2 Math
      </div>

      {/* Main Title & Subtitle */}
      <h1
        className="font-display"
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 3.6rem)',
          fontWeight: '900',
          color: '#ffc107',
          lineHeight: '1.05',
          textShadow: '0 0 24px rgba(255, 193, 7, 0.35)',
          marginBottom: '4px',
        }}
      >
        Numbers to 200
      </h1>
      <h2
        className="font-display"
        style={{
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          fontWeight: '800',
          color: '#ff8a65',
          opacity: 0.9,
          marginBottom: '20px',
        }}
      >
        Counting, Place Value & Number Sense!
      </h2>

      {/* Centered Prompt Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '28px',
          maxWidth: '560px',
          width: '100%',
        }}
      >
        <div
          className="font-display"
          style={{
            background: 'rgba(19, 19, 65, 0.9)',
            border: '1px solid rgba(124, 92, 191, 0.25)',
            borderRadius: '16px',
            padding: '12px 24px',
            fontSize: '0.95rem',
            color: '#ffffff',
            fontWeight: '700',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(12px)',
          }}
        >
          Let's master counting, place value, comparing, and ordering numbers up to 200! 🔁
        </div>
      </div>

      {/* 5 Horizontal Stage Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '10px',
          width: '100%',
          maxWidth: '820px',
          marginBottom: '28px',
        }}
      >
        {stageCards.map((card, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(20, 20, 70, 0.85)',
              border: '1px solid rgba(124, 92, 191, 0.2)',
              borderRadius: '18px',
              padding: '16px 8px',
              textAlign: 'center',
              backdropFilter: 'blur(14px)',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
          >
            <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{card.icon}</div>
            <div
              className="font-display"
              style={{ fontSize: '1rem', fontWeight: '800', color: '#ffffff', marginBottom: '2px' }}
            >
              {card.title}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.65)' }}>{card.desc}</div>
          </div>
        ))}
      </div>

      {/* Primary CTA Button */}
      <button
        type="button"
        onClick={onStartLesson}
        className="btn font-display"
        style={{
          background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
          color: '#111827',
          fontWeight: '900',
          fontSize: '1.25rem',
          padding: '14px 38px',
          borderRadius: '9999px',
          border: 'none',
          boxShadow: '0 0 28px rgba(255, 193, 7, 0.45)',
          cursor: 'pointer',
          marginBottom: '24px',
          transition: 'all 0.2s ease',
        }}
      >
        🚀 Begin Your Journey!
      </button>

      {/* Bottom 3 Pill Badges */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
        {pillBadges.map((badge, idx) => (
          <div
            key={idx}
            className="font-display"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(15, 15, 55, 0.85)',
              border: '1px solid rgba(124, 92, 191, 0.2)',
              borderRadius: '9999px',
              padding: '6px 16px',
              fontSize: '0.85rem',
              fontWeight: '700',
              color: '#ffffff',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span>{badge.icon}</span>
            <span>{badge.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
