import { useState } from 'react';
import { Check, Clock, Zap } from 'lucide-react';

export default function HabitCard({ habit, onComplete }) {
  const [justCompleted, setJustCompleted] = useState(false);

  const handleComplete = () => {
    if (habit.completed || justCompleted) return;
    setJustCompleted(true);
    onComplete(habit.id);
  };

  const isCompleted = habit.completed || justCompleted;

  const difficultyColors = {
    Easy: { bg: '#F0FDF4', text: '#4CAF50', border: 'rgba(76,175,80,0.2)' },
    Medium: { bg: '#FFFBEB', text: '#F59E0B', border: 'rgba(245,158,11,0.2)' },
    Hard: { bg: '#FFF1F2', text: '#FF5252', border: 'rgba(255,82,82,0.2)' },
  };

  const diff = difficultyColors[habit.difficulty] || difficultyColors.Medium;

  return (
    <div className={`habit-card ${isCompleted ? 'completed' : ''}`}>
      <div className="habit-card-top">
        <div className="habit-emoji">{habit.emoji}</div>
        <div className="habit-info">
          <div
            className="habit-name"
            style={{
              textDecoration: isCompleted ? 'line-through' : 'none',
              opacity: isCompleted ? 0.6 : 1,
            }}
          >
            {habit.name || habit.title}
          </div>
          <div className="habit-meta">
            <span
              className="badge"
              style={{
                background: diff.bg,
                color: diff.text,
                border: `1.5px solid ${diff.border}`,
              }}
            >
              {habit.difficulty}
            </span>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 'var(--text-xs)',
                color: 'var(--text-muted)',
                fontWeight: 600,
              }}
            >
              <Clock size={11} />
              {habit.estimatedTime}
            </span>
          </div>
        </div>

        <button
          className={`habit-complete-btn ${isCompleted ? 'done' : ''}`}
          onClick={handleComplete}
          disabled={isCompleted}
          aria-label={isCompleted ? 'Completed' : `Complete ${habit.title}`}
        >
          {isCompleted ? <Check size={18} strokeWidth={3} /> : <Check size={18} strokeWidth={2.5} />}
        </button>
      </div>

      <div className="habit-rewards">
        <div className="reward-chips">
          <div className="reward-chip xp">
            <Zap size={11} fill="currentColor" />
            +{habit.expReward} XP
          </div>
          <div className="reward-chip coin">
            🪙 +{habit.coinReward}
          </div>
        </div>
        {isCompleted && (
          <span
            style={{
              fontSize: 'var(--text-xs)',
              fontWeight: 700,
              color: 'var(--secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            ✓ Done!
          </span>
        )}
      </div>
    </div>
  );
}
