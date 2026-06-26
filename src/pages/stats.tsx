import React, { useState, useEffect, useMemo } from 'react';
import Layout from '../components/Layout';
import MoodTracker from '../components/MoodTracker';
import IVTracker from '../components/IVTracker';
import Toast from '../components/Toast';
import {
  loadData,
  addMood,
  updateIVTherapy,
  getMonthlyMedicationRate,
  getConsecutiveDays,
  getCalendarDays,
  getDaysUntilNextIV,
  getTodayMood,
} from '../utils/storage';

export default function Stats() {
  const [medRate, setMedRate] = useState(0);
  const [consecutive, setConsecutive] = useState(0);
  const [currentMood, setCurrentMood] = useState<'good' | 'ok' | 'bad' | null>(null);
  const [calendarDays, setCalendarDays] = useState<{ day: number; taken: boolean; isToday: boolean; isCurrentMonth: boolean }[]>([]);
  const [lastIVDate, setLastIVDate] = useState('');
  const [ivInterval, setIvInterval] = useState(180);
  const [daysUntilIV, setDaysUntilIV] = useState(-1);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [dataKey, setDataKey] = useState(0);

  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());

  const loadStats = () => {
    const data = loadData();
    setMedRate(getMonthlyMedicationRate());
    setConsecutive(getConsecutiveDays());
    setCurrentMood(getTodayMood());
    setCalendarDays(getCalendarDays(currentYear, currentMonth));
    setLastIVDate(data.ivTherapy.lastDate);
    setIvInterval(data.ivTherapy.intervalDays);
    setDaysUntilIV(getDaysUntilNextIV());
    setDataKey(k => k + 1);
  };

  useEffect(() => { loadStats(); }, [currentYear, currentMonth]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const handleMood = (mood: 'good' | 'ok' | 'bad') => {
    addMood(mood);
    setCurrentMood(mood);
    loadStats();
    showToast('心情已记录 😊');
  };

  const handleIVUpdate = (lastDate: string) => {
    updateIVTherapy({ lastDate, intervalDays: ivInterval });
    loadStats();
    showToast('冲血管记录已更新 📅');
  };

  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  const dayHeaders = ['日', '一', '二', '三', '四', '五', '六'];

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentYear(y => y - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentYear(y => y + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth(m => m + 1);
    }
  };

  return (
    <Layout>
      <Toast message={toastMsg} visible={toastVisible} key={dataKey} />

      <div className="page-title">📊 统计</div>

      {/* Medication Rate */}
      <div className="section-card">
        <div className="section-title">
          💊 服药统计
        </div>
        <div className="stat-row">
          <div>
            <div className="stat-number">{medRate}%</div>
            <div className="stat-label">本月服药率</div>
          </div>
          <div>
            <div className="stat-number">{consecutive}</div>
            <div className="stat-label">连续服药天数</div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="section-card">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
        }}>
          <button
            onClick={prevMonth}
            style={{
              padding: '8px 16px',
              border: 'none',
              background: 'rgba(95,168,211,0.1)',
              borderRadius: '12px',
              fontSize: '24px',
              cursor: 'pointer',
              minHeight: '44px',
              minWidth: '44px',
            }}
          >
            ◀
          </button>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {currentYear}年 {monthNames[currentMonth]}
          </div>
          <button
            onClick={nextMonth}
            style={{
              padding: '8px 16px',
              border: 'none',
              background: 'rgba(95,168,211,0.1)',
              borderRadius: '12px',
              fontSize: '24px',
              cursor: 'pointer',
              minHeight: '44px',
              minWidth: '44px',
            }}
          >
            ▶
          </button>
        </div>

        <div className="calendar-grid">
          {dayHeaders.map(day => (
            <div key={day} className="calendar-header">{day}</div>
          ))}
          {calendarDays.map((d, i) => (
            <div
              key={i}
              className={'calendar-day' +
                (d.taken ? ' taken' : '') +
                (d.isToday ? ' today' : '') +
                (!d.isCurrentMonth ? ' other-month' : '') +
                (d.day === 0 ? ' empty' : '')
              }
            >
              {d.day > 0 ? d.day : ''}
            </div>
          ))}
        </div>
      </div>

      {/* Mood Tracker */}
      <div className="section-card">
        <div className="section-title">
          {currentMood === 'good' ? '😊' : currentMood === 'ok' ? '😐' : currentMood === 'bad' ? '😞' : '💗'} 今日心情
        </div>
        <MoodTracker currentMood={currentMood} onSelect={handleMood} />
      </div>

      {/* IV Therapy */}
      <div className="section-card">
        <div className="section-title">
          💉 冲血管记录
        </div>
        <IVTracker
          key={'iv-' + dataKey}
          lastDate={lastIVDate}
          intervalDays={ivInterval}
          daysUntilNext={daysUntilIV}
          onUpdate={handleIVUpdate}
        />
      </div>
    </Layout>
  );
}
