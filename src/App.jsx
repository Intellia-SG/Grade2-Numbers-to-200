import React from 'react';
import { useGameState, ACTIONS } from './hooks/useGameState.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useAudio } from './hooks/useAudio.js';

import ProgressMap from './components/ProgressMap.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import WonderPhase from './components/phases/WonderPhase.jsx';
import StoryPhase from './components/phases/StoryPhase.jsx';
import SimulatePhase from './components/phases/SimulatePhase.jsx';
import PlayPhase from './components/phases/PlayPhase.jsx';
import ReflectPhase from './components/phases/ReflectPhase.jsx';

import XPTracker from './components/gamification/XPTracker.jsx';
import StreakCounter from './components/gamification/StreakCounter.jsx';
import StarRating from './components/gamification/StarRating.jsx';

import { Volume2, VolumeX, Home } from 'lucide-react';

export default function App() {
  const [state, dispatch] = useGameState();
  useLocalStorage(state, dispatch);
  const { narrate, stopNarration } = useAudio();

  const handleSelectPhase = (phaseKey) => {
    stopNarration();
    dispatch({ type: ACTIONS.SET_PHASE, payload: phaseKey });
  };

  const handleToggleAudio = () => {
    if (state.audioEnabled) {
      stopNarration();
    }
    dispatch({ type: ACTIONS.TOGGLE_AUDIO });
  };

  const handleGoHome = () => {
    stopNarration();
    dispatch({ type: ACTIONS.SET_PHASE, payload: 'intro' });
  };

  const ambientNumbers = [
    { val: '2', top: '15%', left: '10%', rot: '-12deg' },
    { val: '5', top: '8%', left: '72%', rot: '15deg' },
    { val: '81', top: '75%', left: '84%', rot: '22deg' },
    { val: '64', top: '78%', left: '55%', rot: '-18deg' },
    { val: '142', top: '45%', left: '88%', rot: '10deg' },
    { val: '100', top: '65%', left: '8%', rot: '-25deg' },
    { val: '187', top: '35%', left: '5%', rot: '18deg' },
  ];

  return (
    <div className="app-container">
      {/* Floating Ambient Numbers */}
      <div className="floating-numbers">
        {ambientNumbers.map((item, i) => (
          <span
            key={i}
            className="floating-number font-display"
            style={{
              top: item.top,
              left: item.left,
              transform: `rotate(${item.rot})`,
              fontSize: '2.8rem',
              color: 'rgba(255, 255, 255, 0.05)',
              fontWeight: '800',
              position: 'absolute',
            }}
          >
            {item.val}
          </span>
        ))}
      </div>

      {/* Top Left Home Button */}
      {state.phase !== 'intro' && (
        <button
          type="button"
          onClick={handleGoHome}
          className="home-btn"
          title="Go to Intro / Home"
        >
          <Home size={18} />
        </button>
      )}

      {/* Top Centered Pill Navigation (Journey Bar) */}
      {state.phase !== 'intro' && (
        <ProgressMap
          currentPhase={state.phase}
          phaseComplete={state.phaseComplete}
          onSelectPhase={handleSelectPhase}
        />
      )}

      {/* Main Viewport Area */}
      <main className="phase-viewport" style={{ top: state.phase === 'intro' ? '0px' : '64px', padding: state.phase === 'intro' ? '0' : '12px 16px 20px' }}>
        {/* Inner Card Container Wrapper with Speaker Mute Button inside */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '860px', margin: '0 auto' }}>
          {/* Speaker Mute Button Inside Inner Box Header */}
          <button
            type="button"
            onClick={handleToggleAudio}
            className="audio-toggle-btn inner-box-audio"
            title={state.audioEnabled ? 'Mute Narration' : 'Enable Narration'}
          >
            {state.audioEnabled ? <Volume2 size={24} color="#ffc107" /> : <VolumeX size={24} color="#ef5350" />}
          </button>

          {state.phase === 'intro' && (
            <IntroScreen
              onStartLesson={() => handleSelectPhase('wonder')}
            />
          )}

          {state.phase === 'wonder' && (
            <WonderPhase
              audioEnabled={state.audioEnabled}
              narrate={narrate}
              onCompletePhase={() => {
                dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'wonder' });
                handleSelectPhase('story');
              }}
            />
          )}

          {state.phase === 'story' && (
            <StoryPhase
              audioEnabled={state.audioEnabled}
              narrate={narrate}
              onCompletePhase={() => {
                dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'story' });
                handleSelectPhase('simulate');
              }}
            />
          )}

          {state.phase === 'simulate' && (
            <SimulatePhase
              state={state}
              dispatch={dispatch}
              audioEnabled={state.audioEnabled}
              narrate={narrate}
              onCompletePhase={() => {
                dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'simulate' });
                handleSelectPhase('play');
              }}
            />
          )}

          {state.phase === 'play' && (
            <PlayPhase
              state={state}
              dispatch={dispatch}
              audioEnabled={state.audioEnabled}
              narrate={narrate}
              onCompletePhase={() => {
                dispatch({ type: ACTIONS.COMPLETE_PHASE, payload: 'play' });
                handleSelectPhase('reflect');
              }}
            />
          )}

          {state.phase === 'reflect' && (
            <ReflectPhase
              state={state}
              audioEnabled={state.audioEnabled}
              narrate={narrate}
            />
          )}
        </div>
      </main>

      {/* Bottom Floating HUD Bar */}
      {state.phase !== 'intro' && (
        <footer className="hud-container">
          <div className="hud">
            <XPTracker xp={state.xp} />
            <StreakCounter streak={state.streak} />
            <div className="hud-item">
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginRight: '4px' }}>Stars:</span>
              <StarRating score={state.totalStars > 0 ? 9 : 0} size={15} />
            </div>
            <div className="hud-item" style={{ textTransform: 'capitalize' }}>
              <span>👤 {state.selectedAvatar}</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
