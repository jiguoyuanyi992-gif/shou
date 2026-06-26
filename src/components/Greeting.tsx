import React, { useMemo } from 'react';

const greetings = [
  '今天的海风很温柔。',
  '记得按时吃药哦。',
  '身体慢慢养，不着急。',
  '今天也辛苦啦。',
  '阳光正好，心情也要好。',
  '每一天都是新的开始。',
  '您今天气色真好。',
  '海边的日子很舒服。',
];

const Greeting: React.FC = () => {
  const { greeting, timeGreeting } = useMemo(() => {
    const hour = new Date().getHours();
    let timeGreeting = '你好';
    if (hour < 6) timeGreeting = '夜深了';
    else if (hour < 9) timeGreeting = '早上好';
    else if (hour < 12) timeGreeting = '上午好';
    else if (hour < 14) timeGreeting = '中午好';
    else if (hour < 18) timeGreeting = '下午好';
    else if (hour < 21) timeGreeting = '晚上好';
    else timeGreeting = '夜深了';

    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    const greeting = greetings[dayOfYear % greetings.length];

    return { greeting, timeGreeting };
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '20px 0 10px' }}>
      <div style={{
        fontSize: '40px',
        fontWeight: 800,
        color: 'var(--text-primary)',
        marginBottom: '8px',
        lineHeight: 1.3,
      }}>
        {timeGreeting}，伯母 🌊
      </div>
      <div style={{
        fontSize: '22px',
        color: 'var(--text-secondary)',
        fontWeight: 500,
      }}>
        {greeting}
      </div>
    </div>
  );
};

export default Greeting;
