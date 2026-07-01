import { useState } from 'react';
import { achievements, streakCalendar, recentLevelUps, inventory, weeklyStats, monthlyStats } from '../data/dummyData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';

const rarityColors = {
  Common: '#9CA3AF',
  Rare: '#3B82F6',
  Epic: '#6D4AFF',
  Legendary: '#F59E0B',
};

export default function Character({ user }) {
  const [activeSection, setActiveSection] = useState('stats');

  const sections = [
    { id: 'stats', label: '📊 Stats' },
    { id: 'achievements', label: '🏆 Badges' },
    { id: 'inventory', label: '🎒 Gear' },
    { id: 'premium', label: '✨ Premium' },
  ];

  const expPercent = Math.round((user.currentEXP / user.maxEXP) * 100);

  return (
    <div className="page">
      {/* Hero Profile */}
      <div
        style={{
          background: 'var(--primary-gradient)',
          padding: 'calc(var(--safe-top) + var(--space-6)) var(--space-5) var(--space-6)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: -30, right: -30, width: 150, height: 150, background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -20, width: 100, height: 100, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', position: 'relative', zIndex: 1 }}>
          <div
            style={{
              width: 80, height: 80,
              background: 'rgba(255,255,255,0.2)',
              border: '3px solid rgba(255,255,255,0.5)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              position: 'relative',
            }}
          >
            {user.avatar}
            <div
              style={{
                position: 'absolute',
                bottom: -6, right: -6,
                background: 'var(--accent)',
                borderRadius: 'var(--radius-full)',
                padding: '2px 8px',
                fontSize: '0.65rem',
                fontWeight: 800,
                color: '#1A1033',
                border: '2px solid white',
              }}
            >
              Lv.{user.level}
            </div>
          </div>

          <div style={{ color: 'white', flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: 'var(--text-2xl)', lineHeight: 1.1 }}>{user.name}</div>
            <div style={{ fontSize: 'var(--text-sm)', opacity: 0.8, marginBottom: 'var(--space-2)' }}>✨ {user.rank}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                🔥 {user.streak} day streak
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
                🪙 {user.coins.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'var(--space-4)', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', opacity: 0.8, fontWeight: 600, marginBottom: 6 }}>
            <span>⚡ {user.currentEXP} XP</span>
            <span>{user.maxEXP} XP to next level</span>
          </div>
          <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${expPercent}%`,
                height: '100%',
                background: 'rgba(255,255,255,0.9)',
                borderRadius: 'var(--radius-full)',
                boxShadow: '0 0 8px rgba(255,255,255,0.6)',
                transition: 'width 1s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          padding: 'var(--space-3) var(--space-5)',
          borderBottom: '1px solid var(--border-light)',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          overflow: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--text-xs)',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'all 0.2s ease',
              background: activeSection === s.id ? 'var(--primary)' : 'var(--surface-2)',
              color: activeSection === s.id ? 'white' : 'var(--text-secondary)',
              fontFamily: 'var(--font)',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="content">
        {/* ── STATS ── */}
        {activeSection === 'stats' && (
          <>
            {/* Quick stat chips */}
            <div className="stat-chips">
              <div className="stat-chip">
                <span className="stat-chip-value">{user.totalHabitsCompleted}</span>
                <span className="stat-chip-label">Habits Done</span>
              </div>
              <div className="stat-chip">
                <span className="stat-chip-value">{user.streak}</span>
                <span className="stat-chip-label">Day Streak</span>
              </div>
              <div className="stat-chip">
                <span className="stat-chip-value">{achievements.filter(a => a.unlocked).length}</span>
                <span className="stat-chip-label">Badges</span>
              </div>
            </div>

            {/* Weekly Chart */}
            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>
                📈 Weekly Completion %
              </h3>
              <div style={{ height: 160 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyStats} barSize={24}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: 'Poppins', fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontFamily: 'Poppins', fontSize: 12 }}
                      formatter={(v) => [`${v}%`, 'Completion']}
                    />
                    <Bar dataKey="completion" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6D4AFF" />
                        <stop offset="100%" stopColor="#A855F7" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* EXP Growth */}
            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>
                ⚡ EXP Growth (Monthly)
              </h3>
              <div style={{ height: 160 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fontFamily: 'Poppins', fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontFamily: 'Poppins', fontSize: 12 }}
                    />
                    <Line type="monotone" dataKey="exp" stroke="#6D4AFF" strokeWidth={3} dot={{ fill: '#6D4AFF', r: 5 }} activeDot={{ r: 7 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Streak Calendar */}
            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>
                🔥 Streak Calendar (84 days)
              </h3>
              <div className="streak-calendar">
                {streakCalendar.map((day, i) => (
                  <div
                    key={i}
                    className={`streak-cell level-${day.level}`}
                    title={`${day.date}: ${day.level > 0 ? 'Active' : 'Missed'}`}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'var(--space-3)', alignItems: 'center' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>Less</span>
                {[0, 1, 2, 3].map(l => (
                  <div key={l} className={`streak-cell level-${l}`} style={{ width: 12, height: 12 }} />
                ))}
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>More</span>
              </div>
            </div>

            {/* Recent Level Ups */}
            <div className="card">
              <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>
                🏆 Recent Level Ups
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {recentLevelUps.map(lu => (
                  <div
                    key={lu.level}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      background: 'var(--surface)',
                      borderRadius: 'var(--radius)',
                      padding: 'var(--space-3)',
                    }}
                  >
                    <div
                      style={{
                        width: 40, height: 40,
                        background: 'var(--primary-gradient)',
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white', fontWeight: 800,
                        fontSize: 'var(--text-sm)',
                      }}
                    >
                      {lu.level}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>Level {lu.level} Reached!</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{lu.date}</div>
                    </div>
                    <div className="reward-chip xp">
                      <span>⚡</span> {lu.expEarned.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── ACHIEVEMENTS ── */}
        {activeSection === 'achievements' && (
          <>
            <div style={{ display: 'flex', gap: 12 }}>
              <div className="stat-chip" style={{ flex: 1 }}>
                <span className="stat-chip-value">{achievements.filter(a => a.unlocked).length}</span>
                <span className="stat-chip-label">Unlocked</span>
              </div>
              <div className="stat-chip" style={{ flex: 1 }}>
                <span className="stat-chip-value">{achievements.filter(a => !a.unlocked).length}</span>
                <span className="stat-chip-label">Locked</span>
              </div>
              <div className="stat-chip" style={{ flex: 1 }}>
                <span className="stat-chip-value">{Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%</span>
                <span className="stat-chip-label">Complete</span>
              </div>
            </div>

            <div className="badges-grid">
              {achievements.map(a => (
                <div key={a.id} className={`badge-card ${a.unlocked ? 'unlocked' : 'locked'}`}>
                  <div className="badge-emoji">{a.emoji}</div>
                  <div className="badge-name">{a.title}</div>
                  {a.unlocked && (
                    <div style={{ fontSize: '0.55rem', color: 'var(--secondary)', fontWeight: 700 }}>✓ Unlocked</div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── INVENTORY ── */}
        {activeSection === 'inventory' && (
          <>
            <div
              style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius)',
                padding: 'var(--space-3) var(--space-4)',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-secondary)',
                fontWeight: 500,
              }}
            >
              🎒 Equipment — Equip items to boost your stats and customize your character
            </div>
            <div className="inventory-grid">
              {inventory.map(item => (
                <div key={item.id} className={`inventory-card ${item.equipped ? 'equipped' : ''}`}>
                  <div className="inv-emoji">{item.emoji}</div>
                  <div className="inv-info">
                    <div className="inv-name">{item.name}</div>
                    <div className={`inv-rarity ${item.rarity}`}>{item.rarity}</div>
                    {item.equipped && (
                      <div style={{ fontSize: '0.6rem', color: 'var(--primary)', fontWeight: 700, marginTop: 2 }}>EQUIPPED</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── PREMIUM ── */}
        {activeSection === 'premium' && (
          <>
            <div className="premium-banner">
              <div style={{ fontWeight: 900, fontSize: 'var(--text-2xl)', marginBottom: 8 }}>
                Unlock Your Full Potential ✨
              </div>
              <p style={{ fontSize: 'var(--text-sm)', opacity: 0.8, lineHeight: 1.6 }}>
                Upgrade to VIP Pass and unlock unlimited habits, advanced AI coaching, and exclusive avatar skins.
              </p>
            </div>

            <div className="premium-grid">
              <div className="premium-plan">
                <div className="plan-title" style={{ color: 'var(--text-primary)' }}>FREE</div>
                {['3 Habits / day', 'Basic AI Coach', 'Standard Progress', '5 Badge Slots', 'Community Access'].map(f => (
                  <div key={f} className="plan-feature">
                    <span className="check">✓</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>{f}</span>
                  </div>
                ))}
              </div>

              <div className="premium-plan vip">
                <div className="plan-badge">BEST VALUE</div>
                <div className="plan-title">VIP PASS ⚡</div>
                {[
                  'Unlimited Habits',
                  'Avatar Customization',
                  'Exclusive Skins',
                  'Unlimited AI Coaching',
                  'Advanced Analytics',
                  'Streak Shield',
                  'Priority AI Missions',
                  'Early Access Features',
                ].map(f => (
                  <div key={f} className="plan-feature">
                    <span className="check">⭐</span>
                    <span style={{ fontSize: '0.7rem' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-primary btn-full btn-lg">
              ✨ Upgrade to VIP — $4.99/mo
            </button>

            <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              Cancel anytime • 7-day free trial
            </p>
          </>
        )}
      </div>
    </div>
  );
}
