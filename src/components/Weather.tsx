import React, { useState, useEffect } from 'react';

interface WeatherData {
  temp: number;
  code: number;
  location: string;
}

const weatherMap: Record<number, { emoji: string; text: string; tip: string }> = {
  "0": {
    "emoji": "☀️",
    "text": "晴朗",
    "tip": "今天阳光很好，出去散散步吧。"
  },
  "1": {
    "emoji": "🌤️",
    "text": "晴间多云",
    "tip": "天气不错，心情也会好。"
  },
  "2": {
    "emoji": "⛅",
    "text": "多云",
    "tip": "云层有点厚，注意保暖。"
  },
  "3": {
    "emoji": "☁️",
    "text": "阴天",
    "tip": "阴天也别忘了开开心心的。"
  },
  "45": {
    "emoji": "🌫️",
    "text": "雾天",
    "tip": "有雾，出门注意安全。"
  },
  "48": {
    "emoji": "🌫️",
    "text": "大雾",
    "tip": "雾大，尽量少出门哦。"
  },
  "51": {
    "emoji": "🌦️",
    "text": "小毛毛雨",
    "tip": "微微细雨，记得带伞。"
  },
  "53": {
    "emoji": "🌦️",
    "text": "毛毛雨",
    "tip": "外面在下雨，记得带伞。"
  },
  "55": {
    "emoji": "🌦️",
    "text": "大毛毛雨",
    "tip": "雨不大但也要带伞哦。"
  },
  "61": {
    "emoji": "🌧️",
    "text": "小雨",
    "tip": "下雨天，在家休息也好。"
  },
  "63": {
    "emoji": "🌧️",
    "text": "中雨",
    "tip": "下雨了，出门记得带伞。"
  },
  "65": {
    "emoji": "🌧️",
    "text": "大雨",
    "tip": "下大雨了，尽量待在家里。"
  },
  "71": {
    "emoji": "❄️",
    "text": "小雪",
    "tip": "下雪了，注意保暖！"
  },
  "73": {
    "emoji": "❄️",
    "text": "中雪",
    "tip": "雪天路滑，小心走路。"
  },
  "75": {
    "emoji": "❄️",
    "text": "大雪",
    "tip": "大雪天，注意保暖和安全。"
  },
  "80": {
    "emoji": "🌦️",
    "text": "阵雨",
    "tip": "可能会下雨，记得带伞。"
  },
  "81": {
    "emoji": "🌧️",
    "text": "中阵雨",
    "tip": "有阵雨，出门带伞。"
  },
  "82": {
    "emoji": "🌧️",
    "text": "大阵雨",
    "tip": "雨势不小，注意防雨。"
  },
  "95": {
    "emoji": "⛈️",
    "text": "雷阵雨",
    "tip": "打雷下雨，注意安全。"
  },
  "96": {
    "emoji": "⛈️",
    "text": "雷阵雨伴冰雹",
    "tip": "天气不好，请待在家里。"
  },
  "99": {
    "emoji": "⛈️",
    "text": "强雷阵雨",
    "tip": "天气恶劣，请不要外出。"
  }
};

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
        );
        const data = await res.json();
        if (cancelled) return;

        const w = data.current_weather;
        let location = '当前位置';
        try {
          const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=zh`
          );
          const geoData = await geoRes.json();
          if (geoData.results?.[0]) {
            location = geoData.results[0].name;
          }
        } catch {}

        if (!cancelled) {
          setWeather({ temp: Math.round(w.temperature), code: w.weathercode, location });
          setLoading(false);
        }
      } catch {
        if (!cancelled) { setError(true); setLoading(false); }
      }
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
        () => fetchWeather(31.23, 121.47),
        { timeout: 5000, enableHighAccuracy: false }
      );
    } else {
      fetchWeather(31.23, 121.47);
    }

    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="section-card" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontSize: '24px' }}>🌤️</div>
          <div style={{ fontSize: '20px', color: 'var(--text-secondary)' }}>
            正在获取天气...
          </div>
        </div>
      </div>
    );
  }

  if (error || !weather) return null;

  const info = weatherMap[weather.code] || { emoji: '🌤️', text: '未知', tip: '天气多变，照顾好自己。' };

  return (
    <div className="section-card" style={{ padding: '16px 20px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '40px' }}>{info.emoji}</span>
          <div>
            <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              {weather.temp}°C
            </div>
            <div style={{ fontSize: '18px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {info.text}
            </div>
          </div>
        </div>
        <div style={{ fontSize: '16px', color: 'var(--text-secondary)', textAlign: 'right' }}>
          {weather.location}
        </div>
      </div>
      <div style={{ marginTop: '8px', fontSize: '18px', color: 'var(--text-secondary)', fontWeight: 500 }}>
        🌊 {info.tip}
      </div>
    </div>
  );
};

export default Weather;
