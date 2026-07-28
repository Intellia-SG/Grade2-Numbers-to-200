import { mulberry32 } from './rng.js';
import { shuffleArray } from './shuffle.js';
import { questionBank } from '../data/questionBank.js';

export function generateSessionQuestions(seed = Date.now()) {
  const rng = mulberry32(seed);
  const worlds = [];

  for (let w = 0; w < 10; w++) {
    const difficulty = w < 3 ? 1 : w < 6 ? 2 : 3;
    
    // Instantiate all 10 types for each world tier
    const worldQuestions = questionBank.map((gen, idx) => {
      const q = gen(rng, difficulty);
      return {
        ...q,
        id: `Q${idx + 1}_W${w + 1}_${Math.floor(rng() * 1000)}`,
        world: w,
      };
    });

    worlds.push(shuffleArray(worldQuestions, rng));
  }

  return worlds.flat(); // 100 total questions grouped by world
}
