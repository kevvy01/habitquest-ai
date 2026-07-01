import { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, Clock, Zap, AlertTriangle } from 'lucide-react';
import { aiInsights, bonusMissions as initialMissions } from '../data/dummyData';

function CountdownTimer({ targetTime }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const [hours, mins] = targetTime.split(':').map(Number);
      const target = new Date();
      target.setHours(hours, mins, 0, 0);
      if (target < now) target.setDate(target.getDate() + 1);
      const diff = target - now;
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${h}h ${m}m ${s}s`);
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetTime]);

  return (
    <div className="countdown">
      <Clock size={12} />
      {timeLeft} left
    </div>
  );
}

const aiMessages = [
  "You're becoming more consistent. Your habit completion rate has increased by 23% this week.",
  "You maintained a 7-day streak! Your brain is forming powerful neural pathways.",
  "Based on your schedule, I recommend tackling your hardest habit (Exercise) before 9 AM.",
  "You're in the top 15% of HabitQuest users globally. Keep pushing!",
  "Your reading consistency is outstanding. Consider upgrading to 30-minute sessions.",
];

let msgIdx = 0;

export default function AICoach({ missions, onAcceptMission }) {
  const [localMissions, setLocalMissions] = useState(missions);
  const [regenerating, setRegenerating] = useState(false);
  const [aiMsg, setAiMsg] = useState(aiMessages[0]);
  const [insights] = useState(aiInsights);

  const handleAccept = (id) => {
    setLocalMissions(prev => prev.map(m => m.id === id ? { ...m, accepted: true } : m));
    onAcceptMission(id);
  };

  const handleRegenerate = () => {
    setRegenerating(true);
    setTimeout(() => {
      msgIdx = (msgIdx + 1) % aiMessages.length;
      setAiMsg(aiMessages[msgIdx]);
      setRegenerating(false);
    }, 1200);
  };

  const cardStyles = [
    { bg: 'linear-gradient(135deg, #F3F0FF, #EDE9FE)', border: 'rgba(109,74,255,0.15)' },
    { bg: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)', border: 'rgba(255,107,53,0.2)' },
    { bg: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)', border: 'rgba(76,175,80,0.2)' },
  ];

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">🤖 AI Coach</h1>
        <p className="page-subtitle">Personalized insights powered by AI</p>
      </div>

      <div className="content">
        {/* AI Chat Message */}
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
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 'var(--space-4)' }}>
            <div
              style={{
                width: 44, height: 44, background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0,
              }}
            >
              🤖
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 2 }}>AI Coach</div>
              <div style={{ fontSize: 'var(--text-xs)', opacity: 0.7 }}>Updated just now</div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 'var(--radius)',
              padding: 'var(--space-4)',
              marginBottom: 'var(--space-4)',
              fontSize: 'var(--text-sm)',
              lineHeight: 1.7,
              minHeight: 80,
              transition: 'opacity 0.3s ease',
              opacity: regenerating ? 0.4 : 1,
            }}
          >
            {regenerating ? '...' : `"${aiMsg}"`}
          </div>

          <button
            onClick={handleRegenerate}
            disabled={regenerating}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white', borderRadius: 'var(--radius-full)',
              padding: '8px 16px', fontSize: 'var(--text-xs)',
              fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)',
              transition: 'all 0.2s ease',
            }}
          >
            <RefreshCw size={12} style={{ animation: regenerating ? 'spin 1s linear infinite' : 'none' }} />
            {regenerating ? 'Analyzing...' : 'Regenerate Analysis'}
          </button>
        </div>

        {/* Insights */}
        <div>
          <h2 className="section-title" style={{ marginBottom: 'var(--space-4)' }}>📊 AI Insights</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {insights.map((insight, i) => (
              <div
                key={insight.id}
                style={{
                  background: cardStyles[i % 3].bg,
                  border: `1.5px solid ${cardStyles[i % 3].border}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-5)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>{insight.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 6 }}>
                  {insight.title}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-3)' }}>
                  {insight.message}
                </p>
                <div
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: 'white', borderRadius: 'var(--radius-full)',
                    padding: '6px 14px', fontSize: 'var(--text-xs)',
                    fontWeight: 700, color: 'var(--primary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <Zap size={11} fill="currentColor" />
                  {insight.metric}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Missions */}
        <div>
          <h2 className="section-title" style={{ marginBottom: 'var(--space-4)' }}>🎯 Special Missions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {localMissions.map(mission => (
              <div
                key={mission.id}
                style={{
                  background: mission.isUrgent
                    ? 'linear-gradient(135deg, #FFF1F2, #FFE4E6)'
                    : 'linear-gradient(135deg, #FEFCE8, #FEF9C3)',
                  border: `1.5px solid ${mission.isUrgent ? 'rgba(255,82,82,0.25)' : 'rgba(255,193,7,0.3)'}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-5)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 'var(--space-3)' }}>
                  <span style={{ fontSize: '2rem' }}>{mission.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <div style={{ fontWeight: 800, fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
                        {mission.title}
                      </div>
                      {mission.isUrgent && (
                        <span style={{
                          background: 'var(--danger)', color: 'white',
                          borderRadius: 'var(--radius-full)', padding: '2px 8px',
                          fontSize: 'var(--text-xs)', fontWeight: 700,
                        }}>
                          URGENT
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>
                      {mission.description}
                    </p>
                    <CountdownTimer targetTime={mission.timeLimit.replace(' AM', '').replace(' PM', '')} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-3)' }}>
                  <div className="reward-chip xp">
                    <Zap size={11} fill="currentColor" />
                    +{mission.expReward} XP
                  </div>
                  <div className="reward-chip coin">🪙 +{mission.coinReward}</div>
                </div>

                {mission.accepted ? (
                  <div
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      color: 'var(--secondary)', fontWeight: 700,
                      fontSize: 'var(--text-sm)',
                    }}
                  >
                    <CheckCircle size={16} />
                    Mission Accepted!
                  </div>
                ) : (
                  <button
                    className="btn btn-primary btn-full btn-sm"
                    onClick={() => handleAccept(mission.id)}
                  >
                    ⚡ Accept Mission
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Smart Streak Saver */}
        <div
          style={{
            background: 'linear-gradient(135deg, #FFF1F2, #FFE4E6)',
            border: '1.5px solid rgba(255,82,82,0.2)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-3)' }}>
            <AlertTriangle size={18} color="var(--danger)" />
            <span style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--danger)' }}>
              🛡️ Smart Streak Saver
            </span>
          </div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-3)' }}>
            You have <strong>2 habits remaining</strong> today. Complete a quick <strong>5-minute reading session</strong> to maintain your 7-day streak!
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <CountdownTimer targetTime="23:59" />
            <div
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'var(--danger-alpha)', borderRadius: 'var(--radius-full)',
                padding: '4px 12px', fontSize: 'var(--text-xs)', fontWeight: 700,
                color: 'var(--danger)',
              }}
            >
              🔥 7-day streak at risk!
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
