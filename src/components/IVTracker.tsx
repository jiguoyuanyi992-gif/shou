import React from 'react';

interface IVTrackerProps {
  lastDate: string;
  intervalDays: number;
  daysUntilNext: number;
  onUpdate: (lastDate: string) => void;
}

const IVTracker: React.FC<IVTrackerProps> = ({ lastDate, intervalDays, daysUntilNext, onUpdate }) => {
  const handleRecord = () => {
    const today = new Date().toISOString().split('T')[0];
    onUpdate(today);
  };

  return (
    <div>
      {lastDate ? (
        <>
          <div style={{
            textAlign: 'center',
            padding: '16px 0',
          }}>
            <div style={{ fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
              上次冲血管
            </div>
            <div style={{ fontSize: '20px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              {new Date(lastDate).toLocaleDateString('zh-CN')}
            </div>
            <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              距离下次冲血管
            </div>
            <div style={{
              fontSize: '48px',
              fontWeight: 800,
              color: daysUntilNext <= 0 ? 'var(--danger)' : 'var(--ocean-blue)',
            }}>
              {daysUntilNext <= 0 ? '今天！' : daysUntilNext + '天'}
            </div>
            {daysUntilNext <= 0 && (
              <div style={{
                fontSize: '20px',
                color: 'var(--danger)',
                fontWeight: 600,
                marginTop: '8px',
                animation: 'pulse 2s ease-in-out infinite',
              }}>
                该去冲血管了！
              </div>
            )}
          </div>
          <button
            onClick={handleRecord}
            className="btn-primary"
            style={{ marginTop: '12px' }}
          >
            📅 记录本次冲血管
          </button>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <div style={{ fontSize: '22px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            还没有冲血管记录
          </div>
          <button
            onClick={handleRecord}
            className="btn-primary"
          >
            📅 记录冲血管日期
          </button>
        </div>
      )}
    </div>
  );
};

export default IVTracker;
