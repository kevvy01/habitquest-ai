// ============================================================
// HabitQuest AI — Dummy Data
// ============================================================

export const userData = {
  name: 'Kevin',
  avatar: '🧙‍♂️',
  level: 12,
  rank: 'Shadow Knight',
  currentEXP: 2340,
  maxEXP: 3000,
  coins: 1248,
  streak: 7,
  totalHabitsCompleted: 187,
  joinedDate: '2025-11-15',
  isPremium: false,
};

export const todayHabits = [
  {
    id: 'h1',
    title: 'Drink 8 Glasses of Water',
    emoji: '💧',
    difficulty: 'Easy',
    difficultyColor: '#4CAF50',
    expReward: 25,
    coinReward: 10,
    estimatedTime: '5 min',
    category: 'Health',
    completed: false,
    description: 'Stay hydrated throughout the day',
  },
  {
    id: 'h2',
    title: 'Read 20 Minutes',
    emoji: '📚',
    difficulty: 'Medium',
    difficultyColor: '#FFC107',
    expReward: 50,
    coinReward: 20,
    estimatedTime: '20 min',
    category: 'Learning',
    completed: false,
    description: 'Read a book or article of your choice',
  },
  {
    id: 'h3',
    title: 'Morning Exercise',
    emoji: '🏋️',
    difficulty: 'Hard',
    difficultyColor: '#FF5252',
    expReward: 80,
    coinReward: 35,
    estimatedTime: '30 min',
    category: 'Fitness',
    completed: false,
    description: 'Complete your morning workout routine',
  },
  {
    id: 'h4',
    title: 'Study Programming',
    emoji: '💻',
    difficulty: 'Hard',
    difficultyColor: '#FF5252',
    expReward: 100,
    coinReward: 45,
    estimatedTime: '60 min',
    category: 'Learning',
    completed: false,
    description: 'Practice coding or study a new concept',
  },
  {
    id: 'h5',
    title: 'Sleep Before 11 PM',
    emoji: '😴',
    difficulty: 'Medium',
    difficultyColor: '#FFC107',
    expReward: 40,
    coinReward: 15,
    estimatedTime: '8 hrs',
    category: 'Health',
    completed: false,
    description: 'Maintain healthy sleep schedule',
  },
];

export const aiInsights = [
  {
    id: 'ai1',
    type: 'praise',
    emoji: '🌟',
    title: 'Outstanding Performance!',
    message: "You completed every habit yesterday! Your consistency is paying off. Today's challenge has been upgraded by 10%. Keep the momentum going!",
    metric: '91% completion probability',
    color: '#6D4AFF',
  },
  {
    id: 'ai2',
    type: 'streak',
    emoji: '🔥',
    title: 'Streak Milestone Reached',
    message: "You've maintained a 7-day streak — that puts you in the top 15% of all HabitQuest users. Your brain is forming lasting neural pathways.",
    metric: 'Top 15% globally',
    color: '#FF6B35',
  },
  {
    id: 'ai3',
    type: 'recommendation',
    emoji: '🎯',
    title: 'AI Recommendation',
    message: "Based on your reading pattern, I recommend increasing your reading goal to 30 minutes. You've been consistently finishing 20 mins ahead of time.",
    metric: 'New goal: 30 min read',
    color: '#4CAF50',
  },
];

export const bonusMissions = [
  {
    id: 'bm1',
    title: "Today's Bonus Mission",
    description: 'Complete 3 habits before noon and earn a 2x EXP multiplier for the rest of the day.',
    expReward: 150,
    coinReward: 75,
    timeLimit: '11:59 AM',
    difficulty: 'Special',
    emoji: '⚡',
    accepted: false,
  },
  {
    id: 'bm2',
    title: 'Emergency Streak Shield',
    description: "You only have 2 tasks left today! Complete a quick 5-minute reading session to save your 7-day streak.",
    expReward: 50,
    coinReward: 30,
    timeLimit: '11:59 PM',
    difficulty: 'Urgent',
    emoji: '🛡️',
    accepted: false,
    isUrgent: true,
  },
];

export const achievements = [
  { id: 'a1', title: 'First Quest', emoji: '⚔️', description: 'Complete your first habit', unlocked: true, date: '2025-11-16' },
  { id: 'a2', title: 'Hydration King', emoji: '💧', description: 'Drink water 7 days in a row', unlocked: true, date: '2025-11-23' },
  { id: 'a3', title: '7 Day Streak', emoji: '🔥', description: 'Maintain a 7-day streak', unlocked: true, date: '2025-11-22' },
  { id: 'a4', title: 'Morning Hero', emoji: '🌅', description: 'Complete all habits before 9 AM', unlocked: true, date: '2025-12-01' },
  { id: 'a5', title: 'Study Master', emoji: '🎓', description: 'Study programming for 30 days', unlocked: true, date: '2025-12-15' },
  { id: 'a6', title: 'Level 10', emoji: '🏆', description: 'Reach level 10', unlocked: true, date: '2026-01-05' },
  { id: 'a7', title: '30 Day Streak', emoji: '🌟', description: 'Maintain a 30-day streak', unlocked: false },
  { id: 'a8', title: 'Iron Will', emoji: '💪', description: 'Complete 200 total habits', unlocked: false },
  { id: 'a9', title: 'Night Owl', emoji: '🦉', description: 'Complete habits after midnight', unlocked: false },
  { id: 'a10', title: 'Speed Runner', emoji: '⚡', description: 'Complete all daily habits in under 2 hours', unlocked: false },
  { id: 'a11', title: 'Centurion', emoji: '🛡️', description: 'Complete 100 missions', unlocked: false },
  { id: 'a12', title: 'AI Whisperer', emoji: '🤖', description: 'Accept 10 AI bonus missions', unlocked: false },
];

export const weeklyStats = [
  { day: 'Mon', completion: 100, exp: 295 },
  { day: 'Tue', completion: 80, exp: 236 },
  { day: 'Wed', completion: 100, exp: 295 },
  { day: 'Thu', completion: 60, exp: 177 },
  { day: 'Fri', completion: 100, exp: 295 },
  { day: 'Sat', completion: 100, exp: 295 },
  { day: 'Sun', completion: 40, exp: 118 },
];

export const monthlyStats = [
  { week: 'W1', exp: 1450, coins: 580, habits: 28 },
  { week: 'W2', exp: 1820, coins: 728, habits: 35 },
  { week: 'W3', exp: 2100, coins: 840, habits: 42 },
  { week: 'W4', exp: 1980, coins: 792, habits: 38 },
];

export const recentLevelUps = [
  { level: 12, date: '2026-01-28', expEarned: 2950 },
  { level: 11, date: '2026-01-14', expEarned: 2750 },
  { level: 10, date: '2026-01-05', expEarned: 2500 },
];

export const streakCalendar = (() => {
  const days = [];
  const today = new Date();
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const rand = Math.random();
    days.push({
      date: d.toISOString().split('T')[0],
      level: rand > 0.3 ? (rand > 0.7 ? 3 : rand > 0.5 ? 2 : 1) : 0,
    });
  }
  // Ensure last 7 are filled (current streak)
  for (let i = 83; i >= 77; i--) {
    days[days.length - 1 - (83 - i)].level = 3;
  }
  return days;
})();

export const inventory = [
  { id: 'inv1', name: 'Dragon Shield', emoji: '🛡️', rarity: 'Legendary', equipped: true },
  { id: 'inv2', name: 'Mage Hat', emoji: '🎩', rarity: 'Rare', equipped: false },
  { id: 'inv3', name: 'Speed Boots', emoji: '👟', rarity: 'Common', equipped: false },
  { id: 'inv4', name: 'Energy Amulet', emoji: '💎', rarity: 'Epic', equipped: true },
];

export const expLevels = [
  { level: 1, requiredEXP: 500 },
  { level: 2, requiredEXP: 1000 },
  { level: 3, requiredEXP: 1500 },
  { level: 4, requiredEXP: 2000 },
  { level: 5, requiredEXP: 2500 },
  { level: 6, requiredEXP: 3000 },
  { level: 7, requiredEXP: 3600 },
  { level: 8, requiredEXP: 4200 },
  { level: 9, requiredEXP: 4900 },
  { level: 10, requiredEXP: 5700 },
  { level: 11, requiredEXP: 6600 },
  { level: 12, requiredEXP: 7600 },
  { level: 13, requiredEXP: 8700 },
  { level: 14, requiredEXP: 9900 },
  { level: 15, requiredEXP: 11200 },
];
