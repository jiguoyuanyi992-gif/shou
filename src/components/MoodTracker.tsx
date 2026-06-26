import React from 'react';

type Mood = 'good' | 'ok' | 'bad';

interface MoodTrackerProps {
  currentMood: Mood | null;
  onSelect: (mood: Mood) => void;
}

const moods: { value: Mood; emoji: string; label: string }[] = [
  { value: 'good', emoji: '😊', label: '今天很好' },
  { value: 'ok', emoji: '😐', label: '一般' },
  { value: 'bad', emoji: '😞', label: '不舒服' },
];

const MoodTracker: React.FC<MoodTrackerProps> = ({ currentMood, onSelect }) => {
  return (
    <div>
      <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
        今天感觉怎么样？
      </div>
      <div className="mood-selector">
        {moods.map((m) => (
          <button
            key={m.value}
            className={'mood-btn' + (currentMood === m.value ? ' selected' : '')}
            onClick={() => onSelect(m.value)}
          >
            <span className="mood-emoji">{m.emoji}</span>
            <span className="mood-label">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodTracker;
