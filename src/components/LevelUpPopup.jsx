import { useEffect, useState } from 'react';
import ConfettiEffect from './ConfettiEffect';

export default function LevelUpPopup({ levelUpData, onDismiss }) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (levelUpData) {
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(t);
    }
  }, [levelUpData]);

  if (!levelUpData) return null;

  return (
    <>
      <ConfettiEffect active={showConfetti} />
      <div className="popup-overlay" onClick={onDismiss} role="dialog" aria-modal="true" aria-label="Level Up!">
        <div className="popup-card" onClick={e => e.stopPropagation()}>
          <span className="popup-emoji">🎉</span>
          <h2 className="popup-title">LEVEL UP!</h2>
          <p className="popup-subtitle">
            You've reached <strong>Level {levelUpData.level}</strong>!
            <br />
            Keep grinding, hero!
          </p>

          <div
            style={{
              background: 'var(--primary-alpha)',
              borderRadius: 'var(--radius)',
              padding: '16px',
              marginBottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <span style={{ fontSize: '2rem' }}>🧙‍♂️</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--primary)' }}>
                  Level {levelUpData.level}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Shadow Knight
                </div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <div className="reward-chip coin">🪙 +100 Bonus Coins</div>
            </div>
          </div>

          <button className="btn btn-primary btn-full" onClick={onDismiss}>
            ⚔️ Continue Quest!
          </button>
        </div>
      </div>
    </>
  );
}
