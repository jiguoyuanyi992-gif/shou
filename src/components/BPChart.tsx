import React, { useState } from 'react';
import { BPRecord } from '../utils/storage';

interface BPChartProps {
  records: BPRecord[];
}

const BPChart: React.FC<BPChartProps> = ({ records }) => {
  const [period, setPeriod] = useState<'7' | '30'>('7');

  const filtered = React.useMemo(() => {
    const days = parseInt(period);
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return records.filter(r => new Date(r.date) >= cutoff);
  }, [records, period]);

  const hasRecords = filtered.length > 0;

  // Simple SVG chart
  const chartWidth = 600;
  const chartHeight = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };

  const normalize = (val: number, min: number, max: number) =>
    ((val - min) / (max - min || 1));

  const getY = (val: number, min: number, max: number) =>
    padding.top + (1 - normalize(val, min, max)) * (chartHeight - padding.top - padding.bottom);

  const { points, minBP, maxBP, labels } = React.useMemo(() => {
    if (filtered.length === 0) {
      return { points: [], minBP: 0, maxBP: 150, labels: [] };
    }
    const allSystolic = filtered.map(r => r.systolic);
    const allDiastolic = filtered.map(r => r.diastolic);
    const min = Math.min(...allSystolic, ...allDiastolic) - 10;
    const max = Math.max(...allSystolic, ...allDiastolic) + 10;

    const stepX = (chartWidth - padding.left - padding.right) / Math.max(filtered.length - 1, 1);

    const pts = filtered.map((r, i) => ({
      x: padding.left + i * stepX,
      systolic: r.systolic,
      diastolic: r.diastolic,
      date: new Date(r.date).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
      abnormal: r.systolic >= 140 || r.systolic < 90 || r.diastolic >= 90 || r.diastolic < 60,
    }));

    const lbls = pts.map(p => p.date);

    return { points: pts, minBP: min, maxBP: max, labels: lbls };
  }, [filtered]);

  const linePoints = (key: 'systolic' | 'diastolic') =>
    points.map((p, i) => ({
      x: p.x,
      y: getY(p[key], minBP, maxBP),
    }));

  const linePath = (key: 'systolic' | 'diastolic') => {
    const pts = linePoints(key);
    if (pts.length === 0) return '';
    return pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
  };

  const areaPath = (key: 'systolic' | 'diastolic') => {
    const pts = linePoints(key);
    if (pts.length === 0) return '';
    const lastX = pts[pts.length - 1].x;
    const baseY = chartHeight - padding.bottom;
    return pts.map((p, i) => (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')
      + ' L' + lastX.toFixed(1) + ',' + baseY
      + ' L' + pts[0].x.toFixed(1) + ',' + baseY + ' Z';
  };

  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = minBP + ((maxBP - minBP) / 4) * i;
    return { y: getY(val, minBP, maxBP), label: Math.round(val) };
  });

  return (
    <div>
      <div className="chart-period-toggle">
        <button
          className={'chart-period-btn' + (period === '7' ? ' active' : '')}
          onClick={() => setPeriod('7')}
        >
          最近7天
        </button>
        <button
          className={'chart-period-btn' + (period === '30' ? ' active' : '')}
          onClick={() => setPeriod('30')}
        >
          最近30天
        </button>
      </div>

      {!hasRecords ? (
        <div style={{
          textAlign: 'center',
          padding: '40px 0',
          color: 'var(--text-secondary)',
          fontSize: '20px',
        }}>
          暂无血压记录
          <div style={{ fontSize: '16px', marginTop: '8px', color: 'var(--text-secondary)' }}>
            开始记录您的血压吧
          </div>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <svg width={chartWidth} height={chartHeight} style={{ minWidth: '100%' }}>
            {/* Grid lines */}
            {yTicks.map((tick, i) => (
              <g key={i}>
                <line
                  x1={padding.left} y1={tick.y}
                  x2={chartWidth - padding.right} y2={tick.y}
                  stroke="rgba(95,168,211,0.1)" strokeWidth="1"
                />
                <text x={padding.left - 8} y={tick.y + 5}
                  textAnchor="end" fontSize="12" fill="var(--text-secondary)">
                  {tick.label}
                </text>
              </g>
            ))}

            {/* Y-axis label */}
            <text x={8} y={padding.top + 10}
              fontSize="12" fill="var(--text-secondary)">
              mmHg
            </text>

            {/* Systolic area */}
            <path d={areaPath('systolic')}
              fill="rgba(95,168,211,0.15)" />

            {/* Systolic line */}
            <path d={linePath('systolic')}
              fill="none" stroke="var(--ocean-blue)" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" />

            {/* Diastolic area */}
            <path d={areaPath('diastolic')}
              fill="rgba(255,190,118,0.15)" />

            {/* Diastolic line */}
            <path d={linePath('diastolic')}
              fill="none" stroke="var(--sunset-orange)" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" />

            {/* Data points - systolic */}
            {points.map((p, i) => (
              <g key={'sys-' + i}>
                <circle cx={p.x} cy={getY(p.systolic, minBP, maxBP)} r="5"
                  fill={p.abnormal ? 'var(--danger)' : 'var(--ocean-blue)'}
                  stroke="white" strokeWidth="2" />
                {p.abnormal && (
                  <circle cx={p.x} cy={getY(p.systolic, minBP, maxBP)} r="8"
                    fill="none" stroke="var(--danger)" strokeWidth="2"
                    strokeDasharray="3,3" />
                )}
              </g>
            ))}

            {/* Data points - diastolic */}
            {points.map((p, i) => (
              <circle key={'dias-' + i}
                cx={p.x} cy={getY(p.diastolic, minBP, maxBP)} r="5"
                fill={p.abnormal ? 'var(--danger)' : 'var(--sunset-orange)'}
                stroke="white" strokeWidth="2" />
            ))}

            {/* X-axis labels */}
            {points.map((p, i) => (
              i % Math.max(1, Math.floor(points.length / 5)) === 0 && (
                <text key={'lbl-' + i}
                  x={p.x} y={chartHeight - 5}
                  textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
                  {p.date}
                </text>
              )
            ))}
          </svg>

          {/* Legend */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            marginTop: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', color: 'var(--text-secondary)' }}>
              <div style={{ width: '16px', height: '3px', background: 'var(--ocean-blue)', borderRadius: '2px' }} />
              收缩压
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', color: 'var(--text-secondary)' }}>
              <div style={{ width: '16px', height: '3px', background: 'var(--sunset-orange)', borderRadius: '2px' }} />
              舒张压
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BPChart;
