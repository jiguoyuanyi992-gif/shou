import React, { useState, useEffect, useMemo } from 'react';
import { loadData, getMonthlyMedicationRate, getDaysUntilNextIV } from '../utils/storage';

const AdviceSuggestions: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const { dailyAdvice, monthlyAdvice } = useMemo(() => {
    if (!ready) return { dailyAdvice: '', monthlyAdvice: '' };
    const data = loadData();
    const tasks = data.tasks;
    const bpRecords = data.bpRecords;
    const moods = data.moods;
    const medRate = getMonthlyMedicationRate();
    const daysUntilIV = getDaysUntilNextIV();
    const todayStr = new Date().toDateString();

    // ---- Daily Advice ----
    const dailyTips: string[] = [];

    if (!tasks.bpPill) {
      dailyTips.push('💊 今天的降压药还没吃，记得按时服用，血压才能稳定。');
    }
    if (!tasks.lipidPill) {
      dailyTips.push('💊 降脂药别忘了吃，对血管健康很重要。');
    }
    if (!tasks.ivTherapy) {
      dailyTips.push('💉 今天有安排冲血管治疗吗？记得去哦。');
    }
    if (!tasks.bpMeasured) {
      dailyTips.push('🩺 今天测一下血压吧，随时了解身体状况。');
    }
    if (tasks.water < 6) {
      dailyTips.push('🥤 今天喝水还不多，记得多喝几杯。');
    }

    const allDone = tasks.bpPill && tasks.lipidPill && tasks.bpMeasured;
    const dailyAdvice = allDone
      ? '🎉 今天的任务都完成啦，伯母真棒！奖励自己一下吧 🏖️'
      : dailyTips[Math.floor(Math.random() * dailyTips.length)];

    // ---- Monthly Advice ----
    const monthlyTips: string[] = [];

    if (medRate < 70) {
      monthlyTips.push('💊 这个月服药率偏低，要记得按时吃药，身体才会越来越好。');
    } else if (medRate < 90) {
      monthlyTips.push('💊 这个月服药率不错，继续加油，保持好习惯！');
    } else {
      monthlyTips.push('💊 这个月服药率很高，您做得非常好，继续保持哦！');
    }

    // Check recent blood pressure
    const recentBPs = bpRecords
      .filter(r => {
        const d = new Date(r.date);
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return d >= monthAgo;
      });

    const abnormalBPs = recentBPs.filter(r => r.systolic >= 140 || r.diastolic >= 90);
    if (abnormalBPs.length > 0) {
      monthlyTips.push('❤️ 最近血压有些偏高，注意多休息，少吃咸的食物。');
    } else if (recentBPs.length > 0) {
      monthlyTips.push('❤️ 最近血压情况不错，继续保持现在的良好习惯！');
    }

    // Check mood
    const recentMoods = moods
      .filter(m => {
        const d = new Date(m.date);
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return d >= monthAgo;
      });
    const badMoodCount = recentMoods.filter(m => m.mood === 'bad').length;
    const goodMoodCount = recentMoods.filter(m => m.mood === 'good').length;

    if (badMoodCount > goodMoodCount && badMoodCount > 0) {
      monthlyTips.push('😊 最近心情不太好，多出去走走晒晒太阳，心情会好起来的。');
    } else if (goodMoodCount > 0) {
      monthlyTips.push('😊 这个月心情不错，保持好心态比什么都重要！');
    }

    // Check IV therapy
    if (daysUntilIV >= 0 && daysUntilIV <= 7) {
      monthlyTips.push('💉 冲血管的日期快到了，记得安排时间去。');
    }

    const monthlyAdvice = monthlyTips[Math.floor(Math.random() * monthlyTips.length)];

    return { dailyAdvice, monthlyAdvice };
  }, [ready]);

  if (!ready) return null;

  return (
    <div className="section-card">
      <div className="section-title">
        🌊 今日小贴士
      </div>
      <div style={{
        fontSize: '22px',
        color: 'var(--text-primary)',
        lineHeight: 1.7,
        padding: '4px 0',
      }}>
        {dailyAdvice}
      </div>
      <div style={{
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid rgba(95,168,211,0.15)',
      }}>
        <div style={{
          fontSize: '18px',
          color: 'var(--text-secondary)',
          marginBottom: '8px',
          fontWeight: 600,
        }}>
          📆 本月小结
        </div>
        <div style={{
          fontSize: '22px',
          color: 'var(--text-primary)',
          lineHeight: 1.7,
        }}>
          {monthlyAdvice}
        </div>
      </div>
    </div>
  );
};

export default AdviceSuggestions;
