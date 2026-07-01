import { useState } from 'react';
import BottomNav from './components/BottomNav';
import LevelUpPopup from './components/LevelUpPopup';
import Home from './pages/Home';
import Quests from './pages/Quests';
import AICoach from './pages/AICoach';
import Character from './pages/Character';
import Settings from './pages/Settings';
import { useHabits } from './hooks/useHabits';

// XP & Coin floating animations
function FloatingReward({ data, type }) {
  if (!data) return null;
  return (
    <div
      className={type === 'xp' ? 'xp-float' : 'coin-float'}
      style={{ top: '35%', left: type === 'xp' ? '30%' : '55%' }}
      key={data.id}
      aria-hidden="true"
    >
      {type === 'xp' ? `+${data.value} XP ⚡` : `+${data.value} 🪙`}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const {
    habits, user, missions,
    levelUpData, xpAnimation, coinAnimation,
    completeHabit, acceptMission, dismissLevelUp,
  } = useHabits();

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home habits={habits} user={user} onComplete={completeHabit} onTabChange={setActiveTab} />;
      case 'quests':
        return <Quests habits={habits} user={user} onComplete={completeHabit} />;
      case 'ai':
        return <AICoach missions={missions} onAcceptMission={acceptMission} />;
      case 'character':
        return <Character user={user} />;
      case 'settings':
        return <Settings user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {/* Page content */}
      <div key={activeTab} style={{ flex: 1, display: 'flex', flexDirection: 'column', animation: 'pageEnter 0.25s ease' }}>
        {renderPage()}
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Floating EXP/Coin Animations */}
      <FloatingReward data={xpAnimation} type="xp" />
      <FloatingReward data={coinAnimation} type="coin" />

      {/* Level Up Popup */}
      <LevelUpPopup levelUpData={levelUpData} onDismiss={dismissLevelUp} />

      <style>{`
        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
