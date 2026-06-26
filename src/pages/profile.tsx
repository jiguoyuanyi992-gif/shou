import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { loadData, saveData, UserSettings } from '../utils/storage';
import { setSoundEnabled, isSoundEnabled } from '../utils/sound';

export default function Profile() {
  const [settings, setSettings] = useState<UserSettings>({
    soundEnabled: true,
    name: '',
  });
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const data = loadData();
    setSettings(data.settings);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  const toggleSound = () => {
    const newVal = !settings.soundEnabled;
    setSettings(prev => ({ ...prev, soundEnabled: newVal }));
    setSoundEnabled(newVal);
    const data = loadData();
    data.settings.soundEnabled = newVal;
    saveData(data);
    showToast(newVal ? '音效已开启 🔊' : '音效已关闭 🔇');
  };

  const handleNameChange = (name: string) => {
    const newSettings = { ...settings, name };
    setSettings(newSettings);
    const data = loadData();
    data.settings = newSettings;
    saveData(data);
  };

  const handleReset = () => {
    if (window.confirm('确定要清除所有数据吗？')) {
      localStorage.removeItem('guardian_data');
      showToast('数据已清除');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <Layout>
      <Toast message={toastMsg} visible={toastVisible} />

      <div className="page-title">👤 我的</div>

      {/* Settings */}
      <div className="section-card">
        <div className="section-title">
          ⚙️ 设置
        </div>

        {/* Sound Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 0',
        }}>
          <div>
            <div style={{ fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)' }}>
              🔊 音效
            </div>
            <div style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
              海浪声、提示音
            </div>
          </div>
          <button
            onClick={toggleSound}
            style={{
              minWidth: '60px',
              height: '36px',
              borderRadius: '18px',
              border: 'none',
              cursor: 'pointer',
              background: settings.soundEnabled ? 'var(--success)' : 'rgba(95,168,211,0.2)',
              position: 'relative',
              transition: 'all 0.3s ease',
              padding: '0',
            }}
          >
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
              position: 'absolute',
              top: '4px',
              left: settings.soundEnabled ? '28px' : '4px',
              transition: 'left 0.3s ease',
            }} />
          </button>
        </div>
      </div>

      {/* About */}
      <div className="section-card">
        <div className="section-title">
          🏖️ 关于守护
        </div>
        <div style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          <p>守护（Guardian）是一个温暖的健康陪伴应用。</p>
          <p style={{ marginTop: '12px' }}>
            愿海风轻拂，健康常伴。
          </p>
          <p style={{ marginTop: '12px', fontSize: '16px', color: 'rgba(90,123,154,0.6)' }}>
            v1.0.0
          </p>
        </div>
      </div>

      {/* Reset */}
      <div className="section-card" style={{ textAlign: 'center' }}>
        <button
          onClick={handleReset}
          style={{
            padding: '12px 24px',
            border: '2px solid var(--danger)',
            borderRadius: '16px',
            background: 'transparent',
            color: 'var(--danger)',
            fontSize: '20px',
            fontWeight: 600,
            cursor: 'pointer',
            minHeight: '56px',
            width: '100%',
            opacity: 0.7,
          }}
        >
          清除所有数据
        </button>
      </div>
    </Layout>
  );
}
