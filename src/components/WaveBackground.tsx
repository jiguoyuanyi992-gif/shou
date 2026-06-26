import React from 'react';

const WaveBackground: React.FC = () => {
  return (
    <div className="wave-container">
      <div className="wave" style={{
        background: 'linear-gradient(180deg, rgba(95,168,211,0.15) 0%, transparent 100%)',
        borderRadius: '50% 50% 0 0',
        animation: 'waveMove 8s linear infinite',
      }} />
      <div className="wave" style={{
        bottom: '-10px',
        opacity: 0.5,
        background: 'linear-gradient(180deg, rgba(95,168,211,0.2) 0%, transparent 100%)',
        borderRadius: '30% 70% 0 0',
        animation: 'waveMove 6s linear infinite reverse',
      }} />
      <div className="wave" style={{
        bottom: '-20px',
        opacity: 0.3,
        background: 'linear-gradient(180deg, rgba(142,216,248,0.3) 0%, transparent 100%)',
        borderRadius: '40% 60% 0 0',
        animation: 'waveMove 10s linear infinite',
      }} />
    </div>
  );
};

export default WaveBackground;
