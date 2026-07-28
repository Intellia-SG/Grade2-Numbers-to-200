import { shuffleArray } from './shuffle.js';

export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}

export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3; // Gold: >=90%
  if (correct >= 7) return 2; // Silver: >=70%
  if (correct >= 6) return 1; // Bronze: >=60% (world unlock gate)
  return 0; // Try again
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 6;
}

export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}

export function generateDistractors(correct, min = 1, max = 200, count = 3, rng = Math.random) {
  const distractors = new Set();
  
  if (typeof correct === 'number') {
    const candidates = [
      correct + 1, correct - 1, correct + 10, correct - 10,
      swapTensOnes(correct), correct + 2, correct - 2, correct + 5, correct - 5,
      correct + 3, correct - 3, correct + 4, correct - 4, correct + 6, correct - 6
    ].filter((d) => d >= min && d <= max && d !== correct);

    shuffleArray(candidates, rng).forEach((d) => {
      if (distractors.size < count) distractors.add(d);
    });

    // Fallback if needed without infinite loops
    let fallback = min;
    while (distractors.size < count && fallback <= max) {
      if (fallback !== correct && !distractors.has(fallback)) {
        distractors.add(fallback);
      }
      fallback++;
    }
  }

  return shuffleArray([correct, ...Array.from(distractors)], rng);
}

function swapTensOnes(n) {
  const hundreds = Math.floor(n / 100);
  const tens = Math.floor((n % 100) / 10);
  const ones = n % 10;
  return hundreds * 100 + ones * 10 + tens;
}
