import React, { useMemo } from 'react';

interface CloudProps {
  count?: number;
}

const Cloud: React.FC<CloudProps> = ({ count = 3 }) => {
  const clouds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: 5 + Math.random() * 25,
      size: 60 + Math.random() * 80,
      duration: 20 + Math.random() * 30,
      delay: Math.random() * -30,
      opacity: 0.15 + Math.random() * 0.15,
    }));
  }, [count]);

  return (
    <>
      {clouds.map((c) => (
        <div
          key={c.id}
          className="cloud"
          style={{
            top: c.top + '%',
            fontSize: c.size + 'px',
            animation: 'cloudFloat ' + c.duration + 's linear infinite',
            animationDelay: c.delay + 's',
            opacity: c.opacity,
          }}
        >
          ☁️
        </div>
      ))}
    </>
  );
};

export default Cloud;
