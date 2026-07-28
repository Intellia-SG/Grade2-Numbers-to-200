import React, { useState, useEffect } from 'react';
import WorldMap from '../gamification/WorldMap.jsx';
import QuestionRenderer from '../quiz/QuestionRenderer.jsx';
import HintOverlay from '../quiz/HintOverlay.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { ACTIONS } from '../../hooks/useGameState.js';
import { getCorrectFeedbackNarration, getIncorrectFeedbackNarration } from '../../utils/narration.js';
import { HelpCircle, Map } from 'lucide-react';
import { calcXP } from '../../utils/scoring.js';

export default function PlayPhase({ state, dispatch, audioEnabled = true, narrate, onCompletePhase }) {
  const { questionSet, currentQuestion, currentWorld, worldScores, hintsUsed, streak } = state;

  const [viewMode, setViewMode] = useState('worldMap');
  const [feedback, setFeedback] = useState(null);

  const currentQ = questionSet[currentQuestion];

  useEffect(() => {
    if (viewMode === 'quiz' && currentQ && audioEnabled) {
      narrate([{ text: currentQ.questionText, style: 'question' }], audioEnabled);
    }
  }, [currentQuestion, viewMode, audioEnabled, narrate, currentQ]);

  const handleSelectWorld = (worldIdx) => {
    dispatch({ type: ACTIONS.SELECT_WORLD, payload: worldIdx });
    setViewMode('quiz');
  };

  const handleAnswer = (answer) => {
    const isCorrect = answer === currentQ.correctAnswer;
    const xpEarned = isCorrect ? calcXP(state.attemptCount + 1, hintsUsed, streak) : 0;

    if (isCorrect) {
      dispatch({ type: ACTIONS.ANSWER_CORRECT });
      if (audioEnabled) narrate(getCorrectFeedbackNarration(), audioEnabled);
    } else {
      dispatch({ type: ACTIONS.ANSWER_INCORRECT });
      if (audioEnabled) narrate(getIncorrectFeedbackNarration(), audioEnabled);
    }

    setFeedback({
      isCorrect,
      explanation: currentQ.explanation,
      xpEarned,
    });
  };

  const handleContinueFeedback = () => {
    setFeedback(null);
    const nextQIdx = currentQuestion + 1;
    if (nextQIdx % 10 === 0 || nextQIdx >= 100) {
      setViewMode('worldMap');
      const worldIdx = Math.floor(currentQuestion / 10);
      if (worldScores[worldIdx] >= 6 && worldIdx === 9) {
        onCompletePhase();
      }
    } else {
      dispatch({ type: ACTIONS.NEXT_QUESTION });
    }
  };

  const handleUseHint = () => {
    if (hintsUsed < 3) {
      dispatch({ type: ACTIONS.USE_HINT });
    }
  };

  return (
    <div style={{ maxWidth: '720px', margin: '1rem auto', width: '100%' }}>
      {viewMode === 'worldMap' ? (
        <WorldMap
          worldScores={worldScores}
          currentWorld={currentWorld}
          onSelectWorld={handleSelectWorld}
        />
      ) : (
        <div className="glass-card" style={{ padding: '1.75rem', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <button
              type="button"
              onClick={() => setViewMode('worldMap')}
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem', padding: '4px 12px' }}
            >
              <Map size={14} /> World Map
            </button>

            <span className="topic-badge">
              World {currentWorld + 1} — Q{(currentQuestion % 10) + 1}/10
            </span>

            <button
              type="button"
              onClick={handleUseHint}
              disabled={hintsUsed >= 3}
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem', padding: '4px 12px', opacity: hintsUsed >= 3 ? 0.4 : 1 }}
            >
              <HelpCircle size={14} /> Hint ({3 - hintsUsed})
            </button>
          </div>

          <QuestionRenderer question={currentQ} onAnswer={handleAnswer} />

          <HintOverlay
            hintsUsed={hintsUsed}
            hint1={currentQ?.hint1}
            hint2={currentQ?.hint2}
            explanation={currentQ?.explanation}
            visual={currentQ?.visual}
            question={currentQ}
          />
        </div>
      )}

      {feedback && (
        <FeedbackOverlay
          isCorrect={feedback.isCorrect}
          explanation={feedback.explanation}
          xpEarned={feedback.xpEarned}
          onContinue={handleContinueFeedback}
        />
      )}
    </div>
  );
}
