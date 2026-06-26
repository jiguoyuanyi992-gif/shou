import React from 'react';
import { useRouter } from 'next/router';

const navItems = [
  { path: '/', icon: '🏠', label: '首页' },
  { path: '/tasks', icon: '📋', label: '任务' },
  { path: '/bp', icon: '❤️', label: '血压' },
  { path: '/stats', icon: '📊', label: '统计' },
  { path: '/profile', icon: '👤', label: '我的' },
];

const BottomNav: React.FC = () => {
  const router = useRouter();

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={'nav-item' + (router.pathname === item.path ? ' active' : '')}
          onClick={() => router.push(item.path)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
