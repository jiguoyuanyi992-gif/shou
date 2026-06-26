import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
  onClose?: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, visible, onClose, duration = 2000 }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        if (onClose) setTimeout(onClose, 400);
      }, duration);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [visible, duration, onClose]);

  return (
    <div className={'toast' + (show ? ' show' : '')}>
      {message}
    </div>
  );
};

export default Toast;
