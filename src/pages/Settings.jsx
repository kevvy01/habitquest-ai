import { useState } from 'react';
import {
  User, Bell, Globe, Clock, Download,
  Info, ChevronRight, Shield, Star, MessageSquare, Trash2
} from 'lucide-react';

const LANGUAGES = ['English', 'Bahasa Indonesia', 'Español', '日本語', '한국어'];

export default function Settings({ user }) {
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [streakAlert, setStreakAlert] = useState(true);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [language, setLanguage] = useState('English');
  const [installMsg, setInstallMsg] = useState('');

  const handleInstall = () => {
    setInstallMsg('Open this page in your mobile browser and tap "Add to Home Screen" to install HabitQuest AI as a PWA!');
    setTimeout(() => setInstallMsg(''), 5000);
  };

  const sections = [
    {
      title: 'Profile',
      items: [
        {
          icon: <User size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #6D4AFF, #A855F7)',
          label: 'Edit Profile',
          action: () => {},
          right: <ChevronRight size={16} color="var(--text-muted)" />,
        },
        {
          icon: <Shield size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
          label: 'Privacy & Security',
          action: () => {},
          right: <ChevronRight size={16} color="var(--text-muted)" />,
        },
        {
          icon: <Star size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #FFC107, #FF9800)',
          label: 'Upgrade to VIP',
          action: () => {},
          right: (
            <span style={{
              background: 'var(--accent)', color: '#1A1033',
              fontSize: '0.65rem', fontWeight: 800,
              padding: '2px 8px', borderRadius: 'var(--radius-full)',
            }}>
              VIP
            </span>
          ),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: <Bell size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #FF6B35, #FF9800)',
          label: 'All Notifications',
          right: (
            <button
              className={`toggle ${notifications ? 'active' : ''}`}
              onClick={() => setNotifications(v => !v)}
              aria-label="Toggle notifications"
            />
          ),
        },
        {
          icon: <Clock size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
          label: 'Daily Reminder',
          right: (
            <button
              className={`toggle ${dailyReminder ? 'active' : ''}`}
              onClick={() => setDailyReminder(v => !v)}
              aria-label="Toggle daily reminder"
            />
          ),
        },
        {
          icon: <Bell size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #FF5252, #FF8A80)',
          label: 'Streak Alerts',
          right: (
            <button
              className={`toggle ${streakAlert ? 'active' : ''}`}
              onClick={() => setStreakAlert(v => !v)}
              aria-label="Toggle streak alerts"
            />
          ),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: <Clock size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #6D4AFF, #A855F7)',
          label: 'Reminder Time',
          right: (
            <input
              type="time"
              value={reminderTime}
              onChange={e => setReminderTime(e.target.value)}
              style={{
                border: '1.5px solid var(--border-light)',
                borderRadius: 8,
                padding: '4px 8px',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font)',
                color: 'var(--text-primary)',
                background: 'var(--surface)',
                outline: 'none',
              }}
            />
          ),
        },
        {
          icon: <Globe size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
          label: `Language: ${language}`,
          action: () => {
            const idx = LANGUAGES.indexOf(language);
            setLanguage(LANGUAGES[(idx + 1) % LANGUAGES.length]);
          },
          right: <ChevronRight size={16} color="var(--text-muted)" />,
        },
      ],
    },
    {
      title: 'App',
      items: [
        {
          icon: <Download size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #6D4AFF, #A855F7)',
          label: 'Install App (PWA)',
          action: handleInstall,
          right: (
            <span style={{
              background: 'var(--primary-alpha)', color: 'var(--primary)',
              fontSize: '0.65rem', fontWeight: 800,
              padding: '2px 8px', borderRadius: 'var(--radius-full)',
            }}>
              Install
            </span>
          ),
        },
        {
          icon: <MessageSquare size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
          label: 'Send Feedback',
          action: () => {},
          right: <ChevronRight size={16} color="var(--text-muted)" />,
        },
        {
          icon: <Info size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #9CA3AF, #D1D5DB)',
          label: 'About HabitQuest AI',
          action: () => {},
          right: <ChevronRight size={16} color="var(--text-muted)" />,
        },
        {
          icon: <Trash2 size={18} color="white" />,
          iconBg: 'linear-gradient(135deg, #FF5252, #FF8A80)',
          label: 'Reset Progress',
          action: () => {},
          right: <ChevronRight size={16} color="var(--text-muted)" />,
          danger: true,
        },
      ],
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">⚙️ Settings</h1>
        <p className="page-subtitle">Customize your HabitQuest experience</p>
      </div>

      <div className="content">
        {/* Profile Card */}
        <div
          style={{
            background: 'var(--primary-gradient)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-5)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-4)',
            color: 'white',
          }}
        >
          <div
            style={{
              width: 60, height: 60,
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.4)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
            }}
          >
            {user.avatar}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)' }}>{user.name}</div>
            <div style={{ fontSize: 'var(--text-xs)', opacity: 0.75 }}>Level {user.level} · {user.rank}</div>
            <div style={{ fontSize: 'var(--text-xs)', opacity: 0.65, marginTop: 2 }}>
              Member since Nov 2025
            </div>
          </div>
          <div
            style={{
              background: user.isPremium ? 'var(--accent)' : 'rgba(255,255,255,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '4px 12px',
              fontSize: 'var(--text-xs)',
              fontWeight: 800,
              color: user.isPremium ? '#1A1033' : 'white',
            }}
          >
            {user.isPremium ? '⭐ VIP' : 'FREE'}
          </div>
        </div>

        {/* Install PWA Message */}
        {installMsg && (
          <div
            style={{
              background: 'var(--primary-alpha)',
              borderRadius: 'var(--radius)',
              padding: 'var(--space-4)',
              fontSize: 'var(--text-sm)',
              color: 'var(--primary)',
              fontWeight: 600,
              lineHeight: 1.5,
              animation: 'fadeIn 0.3s ease',
            }}
          >
            📱 {installMsg}
          </div>
        )}

        {/* Settings Sections */}
        {sections.map(section => (
          <div key={section.title}>
            <div
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 'var(--space-2)',
                paddingLeft: 4,
              }}
            >
              {section.title}
            </div>
            <div className="settings-list">
              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="settings-item"
                  onClick={item.action}
                  style={{ cursor: item.action ? 'pointer' : 'default' }}
                >
                  <div
                    className="settings-icon-wrap"
                    style={{ background: item.iconBg }}
                  >
                    {item.icon}
                  </div>
                  <span
                    className="settings-label"
                    style={{ color: item.danger ? 'var(--danger)' : undefined }}
                  >
                    {item.label}
                  </span>
                  {item.right}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App Info */}
        <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>⚔️</div>
          <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 2 }}>
            HabitQuest AI
          </div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            Version 1.0.0 · Built with ❤️
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
