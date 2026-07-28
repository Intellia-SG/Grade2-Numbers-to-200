import { useEffect } from 'react';
import { ACTIONS } from './useGameState.js';

const SESSION_KEY = 'intellia_numbers_200_v1';

export function useLocalStorage(state, dispatch) {
  // Restore on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Date.now() - parsed.timestamp < 86400000) { // 24hr window
          dispatch({ type: ACTIONS.RESTORE_SESSION, payload: parsed });
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, [dispatch]);

  // Persist on state update
  useEffect(() => {
    if (!state) return;
    try {
      const toSave = {
        phase: state.phase,
        storyPanel: state.storyPanel,
        currentSimStation: state.currentSimStation,
        simStationsComplete: state.simStationsComplete,
        currentQuestion: state.currentQuestion,
        currentWorld: state.currentWorld,
        worldScores: state.worldScores,
        xp: state.xp,
        totalStars: state.totalStars,
        streak: state.streak,
        maxStreak: state.maxStreak,
        badges: state.badges,
        phaseComplete: state.phaseComplete,
        sessionId: state.sessionId,
        selectedAvatar: state.selectedAvatar,
        audioEnabled: state.audioEnabled,
        timestamp: Date.now(),
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);
}
