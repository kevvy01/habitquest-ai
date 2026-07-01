import { useEffect, useState } from 'react';
import HabitCard from '../components/HabitCard';
import ConfettiEffect from '../components/ConfettiEffect';

export default function Quests({ habits, user, onComplete }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [filter, setFilter] = useState('all');
  const [prevCompleted, setPrevCompleted] = useState(habits.filter(h => h.completed).length);

  const completedCount = habits.filter(h => h.completed).length;

  useEffect(() => {
    if (completedCount > prevCompleted) {
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 3000);
      setPrevCompleted(completedCount);
      return () => clearTimeout(t);
    }
  }, [completedCount]);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'done', label: 'Done' },
    { id: 'hard', label: 'Hard' },
  ];

  const filtered = habits.filter(h => {
    if (filter === 'active') return !h.completed;
    if (filter === 'done') return h.completed;
    if (filter === 'hard') return h.difficulty === 'Hard';
    return true;
  });

  const totalEXP = habits.reduce((s, h) => s + h.expReward, 0);
  const earnedEXP = habits.filter(h => h.completed).reduce((s, h) => s + h.expReward, 0);
  const totalCoins = habits.reduce((s, h) => s + h.coinReward, 0);
  const earnedCoins = habits.filter(h => h.completed).reduce((s, h) => s + h.coinReward, 0);

  return (
    <div className="page">
      <ConfettiEffect active={showConfetti} />

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">⚔️ Daily Quests</h1>
        <p className="page-subtitle">Complete habits to earn EXP & coins</p>
      </div>

      <div className="content">
        {/* Progress Overview */}
        <div
          style={{
            background: 'var(--primary-gradient)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, background: 'rgba(255,255,255,0.07)', borderRadius: '50%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', opacity: 0.75, fontWeight: 600, marginBottom: 2 }}>Quest Progress</div>
              <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 900 }}>
                {completedCount}<span style={{ fontSize: 'var(--text-lg)', opacity: 0.7 }}>/{habits.length}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 'var(--text-xs)', opacity: 0.75, fontWeight: 600, marginBottom: 2 }}>EXP Earned</div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>
                ⚡ {earnedEXP}<span style={{ fontSize: 'var(--text-sm)', opacity: 0.7 }}>/{totalEXP}</span>
              </div>
            </div>
          </div>

          <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${habits.length ? (completedCount / habits.length) * 100 : 0}%`,
                background: 'rgba(255,255,255,0.9)',
                borderRadius: 'var(--radius-full)',
                transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                boxShadow: '0 0 8px rgba(255,255,255,0.6)',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 'var(--space-4)' }}>
            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', padding: '4px 12px', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
              🪙 {earnedCoins}/{totalCoins} Coins
            </div>
            {completedCount === habits.length && habits.length > 0 && (
              <div style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 'var(--radius-full)', padding: '4px 12px', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                🏆 All Quests Done!
              </div>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            overflow: 'auto',
            paddingBottom: 4,
            scrollbarWidth: 'none',
          }}
        >
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-sm)',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'all 0.2s ease',
                background: filter === f.id ? 'var(--primary)' : 'var(--surface-2)',
                color: filter === f.id ? 'white' : 'var(--text-secondary)',
                boxShadow: filter === f.id ? '0 4px 12px rgba(109,74,255,0.3)' : 'none',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Habit Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🎉</div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--text-primary)' }}>
                {filter === 'done' ? 'No completed habits yet' : 'All clear!'}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: 4 }}>
                {filter === 'active' ? 'All habits completed! 🎊' : 'No habits match this filter'}
              </div>
            </div>
          ) : (
            filtered.map(habit => (
              <HabitCard key={habit.id} habit={habit} onComplete={onComplete} />
            ))
          )}
        </div>

        {/* Completion Celebration */}
        {completedCount === habits.length && habits.length > 0 && (
          <div
            style={{
              background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)',
              border: '1.5px solid rgba(76,175,80,0.25)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-5)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: 8 }}>🏆</div>
            <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--secondary)' }}>
              Quest Master!
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: 4 }}>
              You've completed all habits today. Amazing work!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
