export const BADGES = [
  {
    id: 'first-steps',
    label: 'First Steps',
    icon: '🌱',
    desc: 'Read your first Ayah',
    check: (s) => s.historyCount >= 1,
  },
  {
    id: 'week-streak',
    label: '7-Day Streak',
    icon: '🔥',
    desc: 'Read for 7 days in a row',
    check: (s) => s.streak >= 7,
  },
  {
    id: 'bookworm',
    label: 'Bookworm',
    icon: '📖',
    desc: 'Bookmark 5 Ayahs',
    check: (s) => s.bookmarksCount >= 5,
  },
  {
    id: 'first-hifz',
    label: 'First Memorization',
    icon: '🧠',
    desc: 'Mark your first Surah as memorized',
    check: (s) => s.memorizedCount >= 1,
  },
  {
    id: 'hifz-hero',
    label: 'Hifz Hero',
    icon: '🏅',
    desc: 'Memorize 5 Surahs',
    check: (s) => s.memorizedCount >= 5,
  },
  {
    id: 'quiz-taker',
    label: 'Quiz Taker',
    icon: '📝',
    desc: 'Complete your first quiz',
    check: (s) => s.quizzesTaken >= 1,
  },
  {
    id: 'perfect-score',
    label: 'Perfect Score',
    icon: '💯',
    desc: 'Score 100% on any quiz',
    check: (s) => s.bestQuizScore >= 100,
  },
  {
    id: 'dedicated',
    label: 'Dedicated Learner',
    icon: '🌙',
    desc: 'Reach a 30-day streak',
    check: (s) => s.streak >= 30,
  },
];

export function computePoints(stats) {
  return (
    stats.streak * 10 +
    stats.bookmarksCount * 5 +
    stats.memorizedCount * 25 +
    stats.quizzesTaken * 10 +
    Math.round(stats.avgQuizScore ?? 0)
  );
}
