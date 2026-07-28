import React, { useState } from 'react';
import BaseTenBlocks from '../shared/BaseTenBlocks.jsx';
import Mascot from '../shared/Mascot.jsx';
import { Plus, Minus, ArrowRight, Check, RotateCcw } from 'lucide-react';

export default function BuildNumberStation({ simRound = 0, onCompleteRound, onStationComplete }) {
  const roundTargets = [
    { target: 45, label: '45 (4 tens, 5 ones)' },
    { target: 134, label: '134 (1 hundred, 3 tens, 4 ones)' },
    { target: 168, label: '168 (1 hundred, 6 tens, 8 ones)' },
    { target: 192, label: '192 (1 hundred, 9 tens, 2 ones)' },
  ];

  const current = roundTargets[simRound % 4];
  const [placed, setPlaced] = useState({ hundreds: 0, tens: 0, ones: 0 });
  const [feedbackMsg, setFeedbackMsg] = useState('Tap the toy crates to add blocks to your mat!');
  const [isSuccess, setIsSuccess] = useState(false);

  const targetH = Math.floor(current.target / 100);
  const targetT = Math.floor((current.target % 100) / 10);
  const targetO = current.target % 10;

  const currentTotal = placed.hundreds * 100 + placed.tens * 10 + placed.ones;

  const addBlock = (type) => {
    if (isSuccess) return;
    setPlaced((prev) => ({ ...prev, [type]: prev[type] + 1 }));
  };

  const removeBlock = (type) => {
    if (isSuccess) return;
    setPlaced((prev) => ({ ...prev, [type]: Math.max(0, prev[type] - 1) }));
  };

  const handleReset = () => {
    if (isSuccess) return;
    setPlaced({ hundreds: 0, tens: 0, ones: 0 });
    setFeedbackMsg('Mat cleared! Tap crates to build again.');
  };

  const handleCheck = () => {
    if (placed.hundreds === targetH && placed.tens === targetT && placed.ones === targetO) {
      setIsSuccess(true);
      setFeedbackMsg(`WOOHOO! You built ${current.target} perfectly! 🎉`);
    } else {
      setFeedbackMsg(`Not quite! Target needs: ${targetH} hundreds, ${targetT} tens, ${targetO} ones.`);
    }
  };

  const handleNext = () => {
    setIsSuccess(false);
    setFeedbackMsg('Tap the toy crates to add blocks to your mat!');
    setPlaced({ hundreds: 0, tens: 0, ones: 0 });

    if (simRound < 3) {
      onCompleteRound();
    } else {
      onStationComplete();
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '660px', margin: '0 auto', textAlign: 'center', padding: '1.75rem' }}>
      {/* Station Title Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="topic-badge">
          🟦 STATION B — BLOCK CRAFTER (Round {simRound + 1}/4)
        </span>
        <span className="font-display" style={{ fontWeight: '900', fontSize: '1.3rem', color: '#ffc107' }}>
          Build: {current.target}
        </span>
      </div>

      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', marginBottom: '1.25rem', fontWeight: '700' }}>
        Tap the 3 Toy Crates below to craft <strong style={{ color: '#ffc107', fontSize: '1.2rem' }}>{current.target}</strong> on your building mat!
      </p>

      {/* 3 Gamified Toy Crates */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '1.25rem' }}>
        {/* Hundred Crate */}
        <div className="glass-card" style={{ padding: '12px', background: 'rgba(59, 130, 246, 0.15)', borderColor: '#3b82f6' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '2px' }}>🟦</div>
          <div className="font-display" style={{ fontSize: '0.88rem', fontWeight: '800', color: '#60a5fa' }}>+100 Flat</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
            <button type="button" onClick={() => removeBlock('hundreds')} className="btn btn-secondary" style={{ padding: '4px 10px', minHeight: '32px' }}><Minus size={14} /></button>
            <span className="font-display" style={{ fontWeight: '900', fontSize: '1.3rem', color: '#60a5fa' }}>{placed.hundreds}</span>
            <button type="button" onClick={() => addBlock('hundreds')} className="btn btn-primary" style={{ padding: '4px 10px', minHeight: '32px' }}><Plus size={14} /></button>
          </div>
        </div>

        {/* Ten Crate */}
        <div className="glass-card" style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.15)', borderColor: '#10b981' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '2px' }}>🟩</div>
          <div className="font-display" style={{ fontSize: '0.88rem', fontWeight: '800', color: '#34d399' }}>+10 Rod</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
            <button type="button" onClick={() => removeBlock('tens')} className="btn btn-secondary" style={{ padding: '4px 10px', minHeight: '32px' }}><Minus size={14} /></button>
            <span className="font-display" style={{ fontWeight: '900', fontSize: '1.3rem', color: '#34d399' }}>{placed.tens}</span>
            <button type="button" onClick={() => addBlock('tens')} className="btn btn-primary" style={{ padding: '4px 10px', minHeight: '32px' }}><Plus size={14} /></button>
          </div>
        </div>

        {/* One Crate */}
        <div className="glass-card" style={{ padding: '12px', background: 'rgba(245, 158, 11, 0.15)', borderColor: '#f59e0b' }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '2px' }}>🟨</div>
          <div className="font-display" style={{ fontSize: '0.88rem', fontWeight: '800', color: '#fbbf24' }}>+1 Cube</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
            <button type="button" onClick={() => removeBlock('ones')} className="btn btn-secondary" style={{ padding: '4px 10px', minHeight: '32px' }}><Minus size={14} /></button>
            <span className="font-display" style={{ fontWeight: '900', fontSize: '1.3rem', color: '#fbbf24' }}>{placed.ones}</span>
            <button type="button" onClick={() => addBlock('ones')} className="btn btn-primary" style={{ padding: '4px 10px', minHeight: '32px' }}><Plus size={14} /></button>
          </div>
        </div>
      </div>

      {/* Building Mat SVG */}
      <div style={{ background: 'rgba(10, 10, 40, 0.85)', padding: '12px', borderRadius: '1.25rem', border: '1px solid rgba(124, 92, 191, 0.25)', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', padding: '0 8px' }}>
          <span className="font-display" style={{ fontWeight: '800', color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem' }}>BUILDING MAT</span>
          <span className="font-display" style={{ fontWeight: '900', color: '#ffc107', fontSize: '1.1rem' }}>Total: {currentTotal}</span>
          <button type="button" onClick={handleReset} className="btn btn-secondary" style={{ padding: '2px 8px', minHeight: '28px', fontSize: '0.75rem' }}>
            <RotateCcw size={12} /> Clear
          </button>
        </div>
        <BaseTenBlocks hundreds={placed.hundreds} tens={placed.tens} ones={placed.ones} animated={true} />
      </div>

      {/* Mascot & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <Mascot mood={isSuccess ? 'celebrating' : 'happy'} size={48} message={feedbackMsg} />

        {!isSuccess ? (
          <button type="button" onClick={handleCheck} className="btn btn-primary btn-lg">
            <Check size={20} /> Check My Building
          </button>
        ) : (
          <button type="button" onClick={handleNext} className="btn btn-primary btn-lg">
            {simRound < 3 ? 'Next Round 🛠️' : 'Finish Station B ✨'} <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
