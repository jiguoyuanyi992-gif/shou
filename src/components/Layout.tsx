import React from 'react';
import Cloud from './Cloud';
import WaveBackground from './WaveBackground';
import BottomNav from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, hideNav = false }) => {
  return (
    <>
      <Cloud count={4} />
      <WaveBackground />
      <div className="page-container page-enter">
        {children}
      </div>
      {!hideNav && <BottomNav />}
    </>
  );
};

export default Layout;
