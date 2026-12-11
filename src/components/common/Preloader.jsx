import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader${visible ? '' : ' preloader--hidden'}`} aria-hidden={!visible}>
      {/* ========== START: REPLACE YOUR CUSTOM PRELOADER HERE ========== */}
      <div className="preloader__mark">
        <span className="preloader__leaf" />
        <span className="preloader__wordmark">ASUP</span>
      </div>
      <span className="preloader__line" />
      {/* ========== END: REPLACE YOUR CUSTOM PRELOADER HERE ========== */}
    </div>
  );
}
