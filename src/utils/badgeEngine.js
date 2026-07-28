export const BADGES = [
  {
    id: 'number_explorer',
    label: '🏅 Number Explorer',
    description: 'Complete Wonder and Story phases',
    icon: '🏅',
    condition: (s) => s.phaseComplete?.wonder && s.phaseComplete?.story,
  },
  {
    id: 'block_builder',
    label: '🥈 Block Builder',
    description: 'Complete all 4 Simulation stations',
    icon: '🥈',
    condition: (s) => s.simStationsComplete?.every(Boolean),
  },
  {
    id: 'number_champion',
    label: '🥇 Number Champion',
    description: 'Score 80%+ in Play phase',
    icon: '🥇',
    condition: (s) => {
      const totalCorrect = s.worldScores?.reduce((sum, ws) => sum + (ws || 0), 0) || 0;
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_10',
    label: '💎 Perfect 10',
    description: 'Score 10/10 in any world',
    icon: '💎',
    condition: (s) => s.worldScores?.some((ws) => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10 consecutive correct answers',
    icon: '🔥',
    condition: (s) => (s.maxStreak || 0) >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 6 phases',
    icon: '🌟',
    condition: (s) => s.phaseComplete && Object.values(s.phaseComplete).every(Boolean),
  },
  {
    id: 'place_value_pro',
    label: '🎯 Place Value Pro',
    description: 'Answer 8 place-value questions correctly',
    icon: '🎯',
    condition: (s) => (s.placeValueCorrect || 0) >= 8,
  },
  {
    id: 'compare_master',
    label: '⚖️ Compare Master',
    description: 'Answer 8 comparison/ordering questions correctly',
    icon: '⚖️',
    condition: (s) => (s.compareCorrect || 0) >= 8,
  },
];

export function checkBadges(state) {
  return BADGES
    .filter((b) => !state.badges?.includes(b.id) && b.condition(state))
    .map((b) => b.id);
}
