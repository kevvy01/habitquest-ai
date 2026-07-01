import { useEffect, useState } from 'react';
import { Zap, TrendingUp, Target, Star } from 'lucide-react';
import HabitCard from '../components/HabitCard';
import { weeklyStats } from '../data/dummyData';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  if (h < 21) return 'Good Evening';
  return 'Good Night';
}

function WeeklyBars({ data }) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayIdx = new Date().getDay();

  return (
    <div className="week-bars">
      {data.map((d, i) => (
        <div className="week-bar-col" key={d.day}>
          <div className="week-bar-track">
            <div
              className={`week-bar-fill ${i === todayIdx ? 'today' : ''}`}
              style={{ height: `${d.completion}%` }}
            />
          </div>
          <span className="week-bar-label" style={{ color: i === todayIdx ? 'var(--accent-dark)' : undefined }}>
            {d.day}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Home({ habits, user, onComplete, onTabChange }) {
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimIn(true), 50);
  }, []);

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;
  const completionPercent = Math.round((completedCount / totalCount) * 100);
  const expPercent = Math.round((user.currentEXP / user.maxEXP) * 100);

  return (
    <div
      className="page"
      style={{
        opacity: animIn ? 1 : 0,
        transform: animIn ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* ── Hero ────────────────────────────── */}
      <div className="hero-section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', position: 'relative', zIndex: 1 }}>
          <div>
            <p className="hero-greeting">{getGreeting()},</p>
            <h1 className="hero-name">{user.name}! ⚔️</h1>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 56, height: 56,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.75rem',
              }}
            >
              {user.avatar}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.7)', marginTop: 2, fontWeight: 700 }}>
              Lv.{user.level}
            </div>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-card">
            <div className="hero-stat-label">⚡ Total EXP</div>
            <div className="hero-stat-value">{user.currentEXP.toLocaleString()}</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-label">🪙 Coins</div>
            <div className="hero-stat-value gold">{user.coins.toLocaleString()}</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-label">🔥 Streak</div>
            <div className="hero-stat-value">{user.streak} Days</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-label">🏆 Level</div>
            <div className="hero-stat-value">{user.level}</div>
          </div>
        </div>
      </div>

      <div className="content">
        {/* ── EXP Card ─────────────────────── */}
        <div
          style={{
            background: 'var(--bg)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)',
            boxShadow: 'var(--shadow-card)',
            border: '1px solid var(--border-light)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>
                ✨ {user.rank}
              </div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: 'var(--text-primary)' }}>
                Level {user.level}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>EXP Progress</div>
              <div style={{ fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--primary)' }}>
                {user.currentEXP} / {user.maxEXP}
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${expPercent}%` }} />
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 6, textAlign: 'right', fontWeight: 600 }}>
            {user.maxEXP - user.currentEXP} XP to Level {user.level + 1}
          </div>
        </div>

        {/* ── Today's Quest Card ────────────── */}
        <div
          style={{
            background: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)',
            border: '1.5px solid rgba(255,193,7,0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-3)' }}>
            <Target size={18} color="var(--accent-dark)" />
            <span style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
              Today's Quest
            </span>
            <span className="badge badge-accent" style={{ marginLeft: 'auto' }}>ACTIVE</span>
          </div>
          <div style={{ marginBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
              <span>{completedCount}/{totalCount} habits done</span>
              <span>{completionPercent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill gold" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="reward-chip xp" style={{ flex: 1, justifyContent: 'center' }}>
              <Zap size={11} fill="currentColor" />
              +{habits.reduce((s, h) => s + h.expReward, 0)} XP Available
            </div>
            <div className="reward-chip coin" style={{ flex: 1, justifyContent: 'center' }}>
              🪙 +{habits.reduce((s, h) => s + h.coinReward, 0)} Coins
            </div>
          </div>
        </div>

        {/* ── Habits ───────────────────────── */}
        <div>
          <div className="section-header">
            <h2 className="section-title">Today's Habits</h2>
            <span className="section-action" onClick={() => onTabChange('quests')}>See All</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {habits.map(habit => (
              <HabitCard key={habit.id} habit={habit} onComplete={onComplete} />
            ))}
          </div>
        </div>

        {/* ── Weekly Progress ───────────────── */}
        <div className="card">
          <div className="section-header" style={{ marginBottom: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} color="var(--primary)" />
              <h2 className="section-title">Weekly Progress</h2>
            </div>
          </div>
          <WeeklyBars data={weeklyStats} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-3)' }}>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>Avg: 83%</span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--secondary)', fontWeight: 700 }}>↑ +12% this week</span>
          </div>
        </div>

        {/* ── Quick Stats ───────────────────── */}
        <div>
          <h2 className="section-title" style={{ marginBottom: 'var(--space-3)' }}>Quick Stats</h2>
          <div className="stat-chips">
            <div className="stat-chip">
              <span className="stat-chip-value">🔥{user.streak}</span>
              <span className="stat-chip-label">Day Streak</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-value">{user.totalHabitsCompleted}</span>
              <span className="stat-chip-label">Total Done</span>
            </div>
            <div className="stat-chip">
              <span className="stat-chip-value">83%</span>
              <span className="stat-chip-label">Consistency</span>
            </div>
          </div>
        </div>

        {/* ── AI Teaser ─────────────────────── */}
        <div
          className="ai-card purple"
          onClick={() => onTabChange('ai')}
          style={{ cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'var(--space-3)' }}>
            <span style={{ fontSize: '1.75rem' }}>🤖</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>AI Coach Insight</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Tap to view full analysis</div>
            </div>
            <Star size={16} color="var(--accent-dark)" style={{ marginLeft: 'auto' }} />
          </div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            "Great job! You completed every habit yesterday. Today's challenge has been increased by <strong>10%</strong>. Estimated completion probability: <strong>91%</strong>"
          </p>
        </div>
      </div>

      {/* Floating AI Button */}
      <div
        className="fab-ai"
        role="button"
        aria-label="Open AI Coach"
        onClick={() => onTabChange('ai')}
      >
        🤖
      </div>
    </div>
  );
}
