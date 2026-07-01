import { Home, CheckSquare, Bot, User, Settings } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'quests', label: 'Quests', Icon: CheckSquare },
  { id: 'ai', label: 'AI Coach', Icon: Bot, badge: true },
  { id: 'character', label: 'Character', Icon: User },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
      {tabs.map(({ id, label, Icon, badge }) => (
        <button
          key={id}
          className={`nav-item ${activeTab === id ? 'active' : ''}`}
          onClick={() => onTabChange(id)}
          aria-label={label}
          aria-current={activeTab === id ? 'page' : undefined}
        >
          <div className="nav-icon-wrap">
            <Icon className="nav-icon" size={22} strokeWidth={2.2} />
            {badge && <span className="nav-badge" aria-hidden="true" />}
          </div>
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
