import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import TaskButton from '../components/TaskButton';
import WaterTracker from '../components/WaterTracker';
import Toast from '../components/Toast';
import { loadData, saveTasks, saveData } from '../utils/storage';
import { playTaskComplete, playTapSound } from '../utils/sound';
import { DailyTasks } from '../utils/storage';

export default function Tasks() {
  const [tasks, setTasks] = useState<DailyTasks>({
    bpPill: false,
    lipidPill: false,
    ivTherapy: false,
    bpMeasured: false,
    water: 0,
    lastUpdated: new Date().toDateString(),
  });
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const data = loadData();
    setTasks(data.tasks);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const completeTask = (key: keyof DailyTasks) => {
    if (key === 'water') return;
    if (tasks[key] === true) return;
    playTaskComplete();
    const newTasks = { ...tasks, [key]: true };
    setTasks(newTasks);
    saveTasks(newTasks);
    const labels: Record<string, string> = {
      bpPill: '降压药已记录 ✓',
      lipidPill: '降脂药已记录 ✓',
      ivTherapy: '冲血管已记录 ✓',
      bpMeasured: '血压已测量 ✓',
    };
    showToast(labels[key] || '已完成 ✓');
  };

  const addWater = () => {
    playTapSound();
    const newCount = Math.min(tasks.water + 1, 12);
    const newTasks = { ...tasks, water: newCount };
    setTasks(newTasks);
    saveTasks(newTasks);
    showToast('+1 杯水 🥤');
  };

  const allDone = tasks.bpPill && tasks.lipidPill && tasks.ivTherapy && tasks.bpMeasured;

  return (
    <Layout>
      <Toast message={toastMsg} visible={toastVisible} />

      <div className="page-title">📋 今日任务</div>

      {allDone && (
        <div className="section-card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>🎉</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--success)' }}>
            今天任务都完成啦！
          </div>
          <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            奖励一下自己吧
          </div>
        </div>
      )}

      <div className="section-card">
        <div className="section-title">
          💊 今天要做的
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <TaskButton
            emoji="💊"
            label="已吃降压药"
            done={tasks.bpPill}
            onClick={() => completeTask('bpPill')}
          />
          <TaskButton
            emoji="💊"
            label="已吃降脂药"
            done={tasks.lipidPill}
            onClick={() => completeTask('lipidPill')}
          />
          <TaskButton
            emoji="💉"
            label="已冲血管"
            done={tasks.ivTherapy}
            onClick={() => completeTask('ivTherapy')}
          />
          <TaskButton
            emoji="🩺"
            label="已测血压"
            done={tasks.bpMeasured}
            onClick={() => completeTask('bpMeasured')}
          />
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">
          🥤 今天喝水
        </div>
        <WaterTracker count={tasks.water} onAdd={addWater} />
      </div>
    </Layout>
  );
}
