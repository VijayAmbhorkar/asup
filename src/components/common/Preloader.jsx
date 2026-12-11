import { useEffect, useState } from 'react';
import Logo from '../../assets/brand/asup-logo.png';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Hide only when ALL resources (images, fonts, scripts) are fully loaded.
    // If the window is already loaded by the time React mounts, hide immediately.
    // Safety timeout: 10 s max — covers slow networks and partial server failures.
    const SAFETY_MS = 10_000;

    function hide() {
      setVisible(false);
    }

    if (document.readyState === 'complete') {
      // Page already fully loaded (e.g. fast cache hit)
      hide();
      return;
    }

    window.addEventListener('load', hide);

    // Fallback: never leave the user staring at a preloader forever
    const safety = window.setTimeout(hide, SAFETY_MS);

    return () => {
      window.removeEventListener('load', hide);
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      className={`preloader${visible ? '' : ' preloader--hidden'}`}
      aria-hidden={!visible}
      role="status"
      aria-label="Page loading"
    >
      <div className="preloader__mark">
        <img
          src={Logo}
          alt="ASUP — Alternative To Single Use Plastic"
          className="brand-icon"
        />
      </div>
      <span className="preloader__line" />
    </div>
  );
}
