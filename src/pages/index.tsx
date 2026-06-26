import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Greeting from '../components/Greeting';
import DailyTip from '../components/DailyTip';
import Weather from '../components/Weather';
import AdviceSuggestions from '../components/AdviceSuggestions';
import { loadData, getMonthlyMedicationRate, getConsecutiveDays, getDaysUntilNextIV, getTodayMood } from '../utils/storage';

export default function Home() {
  const [medRate, setMedRate] = useState(0);
  const [consecutive, setConsecutive] = useState(0);
  const [daysUntilIV, setDaysUntilIV] = useState(-1);
  const [mood, setMood] = useState<'good' | 'ok' | 'bad' | null>(null);
  const [water, setWater] = useState(0);

  useEffect(() => {
    const data = loadData();
    setMedRate(getMonthlyMedicationRate());
    setConsecutive(getConsecutiveDays());
    setDaysUntilIV(getDaysUntilNextIV());
    setMood(getTodayMood());
    setWater(data.tasks.water);
  }, []);

  const now = new Date();
  const isNight = now.getHours() >= 20 || now.getHours() < 5;

  const moodEmoji = mood === 'good' ? '😊' : mood === 'ok' ? '😐' : mood === 'bad' ? '😞' : '';

  return (
    <Layout>
      <Greeting />

      <DailyTip />

      {/* Quick Stats */}
      <div className="section-card">
        <div className="section-title">
          📊 今日概况
        </div>
        <Weather />
        <div className="stat-row">
          <div>
            <div className="stat-number">{medRate}%</div>
            <div className="stat-label">本月服药率</div>
          </div>
          <div>
            <div className="stat-number">{consecutive}</div>
            <div className="stat-label">连续天数</div>
          </div>
          <div>
            <div className="stat-number" style={{ color: daysUntilIV === 0 ? 'var(--danger)' : daysUntilIV < 0 ? 'var(--text-secondary)' : 'var(--ocean-blue)' }}>
              {daysUntilIV < 0 ? '-' : daysUntilIV === 0 ? '✓' : daysUntilIV}
            </div>
            <div className="stat-label">下次冲血管</div>
          </div>
        </div>
      </div>

      <AdviceSuggestions />

      {/* Water Quick View */}
      <div className="section-card">
        <div className="section-title">
          🥤 喝水情况
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            fontSize: '40px',
            fontWeight: 800,
            color: 'var(--ocean-blue)',
          }}>
            {water}
          </div>
          <div style={{ fontSize: '20px', color: 'var(--text-secondary)' }}>
            杯 / 今日目标
          </div>
        </div>
      </div>

      {/* Mood Quick View */}
      {mood && (
        <div className="section-card">
          <div className="section-title">
            {moodEmoji} 今日心情
          </div>
          <div style={{ fontSize: '22px', color: 'var(--text-primary)' }}>
            {mood === 'good' ? '今天很好' : mood === 'ok' ? '一般' : '不舒服'}
          </div>
        </div>
      )}

      {isNight && (
        <div className="section-card" style={{ textAlign: 'center', padding: '20px' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌙</div>
          <div style={{ fontSize: '22px', color: 'var(--text-primary)', fontWeight: 600 }}>
            晚安，伯母
          </div>
          <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            好好休息，明天又是美好的一天
          </div>
        </div>
      )}
    </Layout>
  );
}
