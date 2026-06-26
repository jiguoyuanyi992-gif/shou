import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import BPChart from '../components/BPChart';
import Toast from '../components/Toast';
import { loadData, addBPRecord, BPRecord } from '../utils/storage';
import { playTaskComplete, playTapSound } from '../utils/sound';

export default function BPPage() {
  const [records, setRecords] = useState<BPRecord[]>([]);
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [lastRecord, setLastRecord] = useState<BPRecord | null>(null);

  useEffect(() => {
    const data = loadData();
    setRecords(data.bpRecords);
    if (data.bpRecords.length > 0) {
      const sorted = [...data.bpRecords].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setLastRecord(sorted[0]);
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const handleSave = () => {
    const sys = parseInt(systolic);
    const dia = parseInt(diastolic);
    const pul = parseInt(pulse);

    if (isNaN(sys) || sys < 50 || sys > 250) {
      showToast('请输入正确的收缩压（50-250）');
      return;
    }
    if (isNaN(dia) || dia < 30 || dia > 150) {
      showToast('请输入正确的舒张压（30-150）');
      return;
    }
    if (isNaN(pul) || pul < 30 || pul > 200) {
      showToast('请输入正确的脉搏（30-200）');
      return;
    }

    playTaskComplete();

    const record: BPRecord = {
      date: new Date().toISOString(),
      systolic: sys,
      diastolic: dia,
      pulse: pul,
    };

    addBPRecord(record);
    setRecords(prev => [...prev, record].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    ));
    setLastRecord(record);
    setSystolic('');
    setDiastolic('');
    setPulse('');

    const abnormal = sys >= 140 || sys < 90 || dia >= 90 || dia < 60;
    if (abnormal) {
      showToast('血压数据已保存 ⚠️ 数值偏高，请注意休息');
    } else {
      showToast('血压数据已保存 ✓ 数值正常');
    }
  };

  const getBPStatus = (sys: number, dia: number) => {
    if (sys >= 140 || dia >= 90) return { label: '偏高', color: 'var(--danger)' };
    if (sys < 90 || dia < 60) return { label: '偏低', color: 'var(--warning)' };
    return { label: '正常', color: 'var(--success)' };
  };

  return (
    <Layout>
      <Toast message={toastMsg} visible={toastVisible} />

      <div className="page-title">❤️ 血压记录</div>

      {/* Last Record */}
      {lastRecord && (
        <div className="section-card">
          <div className="section-title">
            📌 最近一次记录
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', padding: '8px 0' }}>
            <div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--ocean-blue)' }}>
                {lastRecord.systolic}
              </div>
              <div style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>收缩压</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(95,168,211,0.2)' }} />
            <div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--sunset-orange)' }}>
                {lastRecord.diastolic}
              </div>
              <div style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>舒张压</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(95,168,211,0.2)' }} />
            <div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)' }}>
                {lastRecord.pulse}
              </div>
              <div style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>脉搏</div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '8px' }}>
            <span style={{
              display: 'inline-block',
              padding: '4px 16px',
              borderRadius: '20px',
              fontSize: '18px',
              fontWeight: 600,
              color: getBPStatus(lastRecord.systolic, lastRecord.diastolic).color,
              background: getBPStatus(lastRecord.systolic, lastRecord.diastolic).color + '15',
            }}>
              {getBPStatus(lastRecord.systolic, lastRecord.diastolic).label}
            </span>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)', marginLeft: '12px' }}>
              {new Date(lastRecord.date).toLocaleDateString('zh-CN')}
            </span>
          </div>
        </div>
      )}

      {/* Input Form */}
      <div className="section-card">
        <div className="section-title">
          ✏️ 记录血压
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          <div className="input-group">
            <label className="input-label">收缩压</label>
            <input
              className="input-field"
              type="number"
              inputMode="numeric"
              placeholder="120"
              value={systolic}
              onChange={e => setSystolic(e.target.value)}
              style={{ textAlign: 'center' }}
            />
          </div>
          <div className="input-group">
            <label className="input-label">舒张压</label>
            <input
              className="input-field"
              type="number"
              inputMode="numeric"
              placeholder="80"
              value={diastolic}
              onChange={e => setDiastolic(e.target.value)}
              style={{ textAlign: 'center' }}
            />
          </div>
          <div className="input-group">
            <label className="input-label">脉搏</label>
            <input
              className="input-field"
              type="number"
              inputMode="numeric"
              placeholder="72"
              value={pulse}
              onChange={e => setPulse(e.target.value)}
              style={{ textAlign: 'center' }}
            />
          </div>
        </div>
        <button
          onClick={handleSave}
          className="btn-primary btn-large"
          style={{ marginTop: '12px' }}
        >
          💾 保存记录
        </button>
      </div>

      {/* Chart */}
      <div className="section-card">
        <div className="section-title">
          📈 血压趋势
        </div>
        <BPChart records={records} />
      </div>
    </Layout>
  );
}
