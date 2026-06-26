import React from 'react';

const tips = [
  '🌊 多喝水，身体更健康。',
  '🌊 今天早点休息，睡个好觉。',
  '🌊 出去散散步，呼吸新鲜空气。',
  '🌊 保持心情放松，凡事看开些。',
  '🌊 记得按时吃药，身体会慢慢好起来的。',
  '🌊 少吃油腻的，对血管好。',
  '🌊 血压平稳就是最好的消息。',
  '🌊 今天也要开开心心的。',
  '🌊 慢慢来，不着急，身体重要。',
  '🌊 海风轻轻吹，心情也会好。',
];

interface DailyTipProps {
  onShow?: (tip: string) => void;
}

const DailyTip: React.FC<DailyTipProps> = ({ onShow }) => {
  const [tip, setTip] = React.useState('');

  React.useEffect(() => {
    const today = new Date().getDate();
    const idx = today % tips.length;
    const t = tips[idx];
    setTip(t);
    if (onShow) onShow(t);
  }, [onShow]);

  return (
    <div className="section-card" style={{ textAlign: 'center', padding: '20px' }}>
      <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)' }}>
        {tip}
      </div>
    </div>
  );
};

export default DailyTip;
