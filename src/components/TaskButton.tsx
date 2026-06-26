import React from 'react';

interface TaskButtonProps {
  emoji: string;
  label: string;
  done: boolean;
  onClick: () => void;
}

const TaskButton: React.FC<TaskButtonProps> = ({ emoji, label, done, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        width: '100%',
        minHeight: '70px',
        padding: '16px 20px',
        border: 'none',
        borderRadius: '20px',
        fontSize: '24px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: done
          ? '0 4px 15px rgba(78, 205, 196, 0.3)'
          : '0 4px 15px rgba(95, 168, 211, 0.2)',
        background: done
          ? 'linear-gradient(135deg, #4ECDC4, #5FA8D3)'
          : 'rgba(255, 248, 240, 0.9)',
        color: done ? '#FFFFFF' : 'var(--text-primary)',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      <span style={{ fontSize: '36px' }}>{emoji}</span>
      <span>{label}</span>
      {done && <span style={{ fontSize: '24px' }}>✓</span>}
    </button>
  );
};

export default TaskButton;
