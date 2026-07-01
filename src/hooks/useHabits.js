import { useState, useCallback, useEffect } from 'react';
import {
  todayHabits as initialHabits,
  userData as initialUser,
  bonusMissions as initialMissions,
} from '../data/dummyData';

// ─── localStorage helpers ───────────────────────────────────────────────────

const STORAGE_KEYS = {
  USER: 'habitquest_user',
  HABITS: 'habitquest_habits',
  HABITS_DATE: 'habitquest_habits_date',
  MISSIONS: 'habitquest_missions',
};

function todayKey() {
  return new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
}

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : initialUser;
  } catch {
    return initialUser;
  }
}

function loadHabits() {
  try {
    const savedDate = localStorage.getItem(STORAGE_KEYS.HABITS_DATE);
    const today = todayKey();
    // Reset completion every new calendar day
    if (savedDate !== today) {
      localStorage.setItem(STORAGE_KEYS.HABITS_DATE, today);
      // Persist fresh habits (completion reset)
      const fresh = initialHabits.map(h => ({ ...h, completed: false }));
      localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(fresh));
      return fresh;
    }
    const raw = localStorage.getItem(STORAGE_KEYS.HABITS);
    return raw ? JSON.parse(raw) : initialHabits;
  } catch {
    return initialHabits;
  }
}

function loadMissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MISSIONS);
    return raw ? JSON.parse(raw) : initialMissions;
  } catch {
    return initialMissions;
  }
}

function saveUser(user) {
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } catch { /* quota exceeded — silently ignore */ }
}

function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  } catch { /* quota exceeded */ }
}

function saveMissions(missions) {
  try {
    localStorage.setItem(STORAGE_KEYS.MISSIONS, JSON.stringify(missions));
  } catch { /* quota exceeded */ }
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits);
  const [user, setUser] = useState(loadUser);
  const [missions, setMissions] = useState(loadMissions);
  const [levelUpData, setLevelUpData] = useState(null);
  const [xpAnimation, setXpAnimation] = useState(null);
  const [coinAnimation, setCoinAnimation] = useState(null);

  // Persist whenever state changes
  useEffect(() => { saveHabits(habits); }, [habits]);
  useEffect(() => { saveUser(user); }, [user]);
  useEffect(() => { saveMissions(missions); }, [missions]);

  const completeHabit = useCallback((habitId) => {
    setHabits(prev => {
      const habit = prev.find(h => h.id === habitId);
      if (!habit || habit.completed) return prev;

      // Trigger animations
      setXpAnimation({ id: Date.now(), value: habit.expReward });
      setCoinAnimation({ id: Date.now() + 1, value: habit.coinReward });
      setTimeout(() => setXpAnimation(null), 2000);
      setTimeout(() => setCoinAnimation(null), 2500);

      // Update user stats
      setUser(currentUser => {
        const newEXP = currentUser.currentEXP + habit.expReward;
        const newCoins = currentUser.coins + habit.coinReward;
        let newLevel = currentUser.level;
        let newMaxEXP = currentUser.maxEXP;
        let didLevelUp = false;

        if (newEXP >= currentUser.maxEXP) {
          newLevel = currentUser.level + 1;
          newMaxEXP = Math.floor(currentUser.maxEXP * 1.25);
          didLevelUp = true;
        }

        if (didLevelUp) {
          setTimeout(() => {
            setLevelUpData({ level: newLevel, rewards: { coins: 100, exp: 0 } });
          }, 800);
        }

        return {
          ...currentUser,
          currentEXP: didLevelUp ? newEXP - currentUser.maxEXP : newEXP,
          maxEXP: newMaxEXP,
          level: newLevel,
          coins: newCoins,
          totalHabitsCompleted: currentUser.totalHabitsCompleted + 1,
        };
      });

      return prev.map(h => h.id === habitId ? { ...h, completed: true } : h);
    });
  }, []);

  const acceptMission = useCallback((missionId) => {
    setMissions(prev => prev.map(m =>
      m.id === missionId ? { ...m, accepted: true } : m
    ));
  }, []);

  const dismissLevelUp = useCallback(() => {
    setLevelUpData(null);
  }, []);

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;
  const completionPercent = Math.round((completedCount / totalCount) * 100);

  return {
    habits,
    user,
    missions,
    levelUpData,
    xpAnimation,
    coinAnimation,
    completeHabit,
    acceptMission,
    dismissLevelUp,
    completedCount,
    totalCount,
    completionPercent,
  };
}
