import { useReducer, useEffect } from 'react';
import { generateSessionQuestions } from '../utils/questionGenerator.js';
import { calcXP, calcTotalStars } from '../utils/scoring.js';
import { checkBadges } from '../utils/badgeEngine.js';

const SESSION_KEY = 'intellia_numbers_200_v1';

export const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  SELECT_AVATAR: 'SELECT_AVATAR',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  SET_STORY_PANEL: 'SET_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  SELECT_WORLD: 'SELECT_WORLD',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};

const initialState = {
  phase: 'intro', // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'
  storyPanel: 0,
  currentSimStation: 0,
  simStationsComplete: [false, false, false, false],
  simRound: 0,

  questionSet: [],
  currentQuestion: 0,
  currentWorld: 0,
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,

  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  placeValueCorrect: 0,
  compareCorrect: 0,

  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    play: false,
    reflect: false,
  },
  sessionId: Date.now(),
  selectedAvatar: 'john',
  audioEnabled: true,
};

function gameReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_PHASE:
      return { ...state, phase: action.payload };

    case ACTIONS.SELECT_AVATAR:
      return { ...state, selectedAvatar: action.payload };

    case ACTIONS.NEXT_STORY_PANEL:
      return { ...state, storyPanel: Math.min(6, state.storyPanel + 1) };

    case ACTIONS.SET_STORY_PANEL:
      return { ...state, storyPanel: action.payload };

    case ACTIONS.COMPLETE_SIM_STATION: {
      const updated = [...state.simStationsComplete];
      updated[action.payload] = true;
      const allComplete = updated.every(Boolean);
      return {
        ...state,
        simStationsComplete: updated,
        phaseComplete: { ...state.phaseComplete, simulate: state.phaseComplete.simulate || allComplete },
      };
    }

    case ACTIONS.ADVANCE_SIM_STATION:
      return {
        ...state,
        currentSimStation: Math.min(3, state.currentSimStation + 1),
        simRound: 0,
      };

    case ACTIONS.NEXT_SIM_ROUND:
      return { ...state, simRound: state.simRound + 1 };

    case ACTIONS.SELECT_WORLD:
      return {
        ...state,
        currentWorld: action.payload,
        currentQuestion: action.payload * 10,
        hintsUsed: 0,
        attemptCount: 0,
      };

    case ACTIONS.ANSWER_CORRECT: {
      const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
      const newStreak = state.streak + 1;
      const worldIdx = Math.floor(state.currentQuestion / 10);
      const updatedWorldScores = [...state.worldScores];
      updatedWorldScores[worldIdx] = (updatedWorldScores[worldIdx] || 0) + 1;

      const q = state.questionSet[state.currentQuestion];
      const isPlaceValue = q?.type === 'place_value_digit' || q?.type === 'expanded_form';
      const isCompare = q?.type === 'compare_numbers' || q?.type === 'order_numbers';

      const newState = {
        ...state,
        xp: state.xp + xpEarned,
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
        worldScores: updatedWorldScores,
        totalStars: calcTotalStars(updatedWorldScores),
        hintsUsed: 0,
        attemptCount: 0,
        placeValueCorrect: state.placeValueCorrect + (isPlaceValue ? 1 : 0),
        compareCorrect: state.compareCorrect + (isCompare ? 1 : 0),
      };

      const newlyUnlocked = checkBadges(newState);
      if (newlyUnlocked.length > 0) {
        newState.badges = [...newState.badges, ...newlyUnlocked];
      }

      return newState;
    }

    case ACTIONS.ANSWER_INCORRECT:
      return {
        ...state,
        streak: 0,
        attemptCount: state.attemptCount + 1,
      };

    case ACTIONS.USE_HINT:
      return {
        ...state,
        hintsUsed: state.hintsUsed + 1,
      };

    case ACTIONS.NEXT_QUESTION:
      return {
        ...state,
        currentQuestion: Math.min(99, state.currentQuestion + 1),
        hintsUsed: 0,
        attemptCount: 0,
      };

    case ACTIONS.COMPLETE_PHASE:
      return {
        ...state,
        phaseComplete: { ...state.phaseComplete, [action.payload]: true },
      };

    case ACTIONS.TOGGLE_AUDIO:
      return { ...state, audioEnabled: !state.audioEnabled };

    case ACTIONS.RESTORE_SESSION:
      return { ...state, ...action.payload };

    case ACTIONS.RESET_SESSION:
      return {
        ...initialState,
        sessionId: Date.now(),
        questionSet: generateSessionQuestions(Date.now()),
      };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Initialize question set on mount if empty
  useEffect(() => {
    if (!state.questionSet || state.questionSet.length === 0) {
      const qSet = generateSessionQuestions(state.sessionId);
      dispatch({ type: ACTIONS.RESTORE_SESSION, payload: { questionSet: qSet } });
    }
  }, [state.sessionId, state.questionSet]);

  return [state, dispatch];
}
