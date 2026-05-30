import { useState, useEffect } from 'react';

const LoadingScreen = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loading-screen${fadeOut ? ' fade-out' : ''}`}>
      <div className="loading-logo-wrap">
        <span className="loading-s">S</span>
        <div className="loading-arc" />
      </div>
    </div>
  );
};

export default LoadingScreen;
