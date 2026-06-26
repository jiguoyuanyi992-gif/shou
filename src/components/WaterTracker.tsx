import React, { useState, useEffect } from 'react';

interface WaterTrackerProps {
  count: number;
  onAdd: () => void;
}

const MAX_WATER = 12;

const WaterTracker: React.FC<WaterTrackerProps> = ({ count, onAdd }) => {
  const fillPercent = Math.min((count / MAX_WATER) * 100, 100);

  return (
    <div>
      <div className="water-display">
        <div className="water-count">{count}</div>
        <div className="water-unit">杯</div>
        <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginTop: '8px' }}>
          今天已喝
        </div>
      </div>

      <button
        onClick={onAdd}
        disabled={count >= MAX_WATER}
        className="btn-primary btn-large"
        style={{ marginBottom: '20px' }}
      >
        +1 杯水 🥤
      </button>

      <div style={{
        fontSize: '16px',
        color: 'var(--text-secondary)',
        textAlign: 'center',
        marginBottom: '16px',
      }}>
        目标：{MAX_WATER}杯 | 还差 {Math.max(MAX_WATER - count, 0)} 杯
      </div>

      <div className="water-fill">
        <div
          className="water-fill-inner"
          style={{ height: fillPercent + '%' }}
        >
          <div
            className="water-fill-wave"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 40'%3E%3Cpath fill='rgba(255,255,255,0.3)' d='M0,20 C320,40 480,0 720,20 C960,40 1120,0 1440,20 L1440,40 L0,40 Z'/%3E%3C/svg%3E")`,
              backgroundSize: '720px 10px',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;
