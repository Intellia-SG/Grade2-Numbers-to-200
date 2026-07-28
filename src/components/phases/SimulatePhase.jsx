import React, { useEffect } from 'react';
import CountingPathStation from '../simulations/CountingPathStation.jsx';
import BuildNumberStation from '../simulations/BuildNumberStation.jsx';
import BalanceScaleStation from '../simulations/BalanceScaleStation.jsx';
import LineThemUpStation from '../simulations/LineThemUpStation.jsx';
import { ACTIONS } from '../../hooks/useGameState.js';
import { getStationIntroNarration } from '../../utils/narration.js';
import { CheckCircle2 } from 'lucide-react';

export default function SimulatePhase({ state, dispatch, audioEnabled = true, narrate, onCompletePhase }) {
  const { currentSimStation, simStationsComplete, simRound } = state;

  useEffect(() => {
    if (audioEnabled) {
      narrate(getStationIntroNarration(currentSimStation), audioEnabled);
    }
  }, [currentSimStation, audioEnabled, narrate]);

  const handleCompleteStation = (stationIdx) => {
    dispatch({ type: ACTIONS.COMPLETE_SIM_STATION, payload: stationIdx });
    if (stationIdx < 3) {
      dispatch({ type: ACTIONS.ADVANCE_SIM_STATION });
    } else {
      onCompletePhase();
    }
  };

  const handleNextRound = () => {
    dispatch({ type: ACTIONS.NEXT_SIM_ROUND });
  };

  const stationTabs = [
    { title: 'Hopscotch River', icon: '🐸' },
    { title: 'Block Crafter', icon: '🟦' },
    { title: 'See-Saw Scale', icon: '⚖️' },
    { title: 'Number Train', icon: '🚂' },
  ];

  return (
    <div style={{ maxWidth: '720px', margin: '1rem auto', width: '100%' }}>
      {/* Gamified Station Selector Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '1.25rem' }}>
        {stationTabs.map((tab, idx) => {
          const isActive = currentSimStation === idx;
          const isDone = simStationsComplete[idx];

          return (
            <button
              key={idx}
              type="button"
              onClick={() => dispatch({ type: ACTIONS.RESTORE_SESSION, payload: { currentSimStation: idx, simRound: 0 } })}
              className={`font-display ${isActive ? 'pulse-glow' : ''}`}
              style={{
                fontSize: '0.85rem',
                fontWeight: '800',
                padding: '10px 6px',
                borderRadius: '1.25rem',
                border: isActive
                  ? '2px solid #ffc107'
                  : isDone
                  ? '2px solid #10b981'
                  : '1px solid rgba(124, 92, 191, 0.25)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(255, 193, 7, 0.25), rgba(255, 152, 0, 0.15))'
                  : isDone
                  ? 'rgba(16, 185, 129, 0.18)'
                  : 'rgba(20, 20, 70, 0.75)',
                color: isActive ? '#ffc107' : isDone ? '#34d399' : '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                backdropFilter: 'blur(10px)',
                boxShadow: isActive ? '0 0 20px rgba(255, 193, 7, 0.4)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ fontSize: '1.4rem' }}>{tab.icon}</span>
              <span>{tab.title}</span>
              {isDone && <CheckCircle2 size={15} color="#34d399" style={{ marginTop: '2px' }} />}
            </button>
          );
        })}
      </div>

      {/* Active Simulation Station Game */}
      {currentSimStation === 0 && (
        <CountingPathStation
          simRound={simRound}
          onCompleteRound={handleNextRound}
          onStationComplete={() => handleCompleteStation(0)}
        />
      )}

      {currentSimStation === 1 && (
        <BuildNumberStation
          simRound={simRound}
          onCompleteRound={handleNextRound}
          onStationComplete={() => handleCompleteStation(1)}
        />
      )}

      {currentSimStation === 2 && (
        <BalanceScaleStation
          simRound={simRound}
          onCompleteRound={handleNextRound}
          onStationComplete={() => handleCompleteStation(2)}
        />
      )}

      {currentSimStation === 3 && (
        <LineThemUpStation
          simRound={simRound}
          onCompleteRound={handleNextRound}
          onStationComplete={() => handleCompleteStation(3)}
        />
      )}
    </div>
  );
}
