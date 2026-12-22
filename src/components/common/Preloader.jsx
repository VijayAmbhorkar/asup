import { useEffect, useState } from 'react';
import Logo from '../../assets/brand/asup-logo.webp';

/**
 * Branded ASUP Logo Preloader.
 * - Initial mount: fades out once React mounts and the DOM is ready (never blocks interactivity).
 * - Suspense fallback (`isFallback={true}`): stays visible until lazy route chunk resolves.
 */
export default function Preloader({ isFallback = false }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (isFallback) return undefined;

    let frameId = null;

    function hide() {
      frameId = window.requestAnimationFrame(() => {
        setVisible(false);
      });
    }

    if (document.readyState !== 'loading') {
      hide();
      return () => {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
      };
    }

    document.addEventListener('DOMContentLoaded', hide, { once: true });
    const safetyTimer = window.setTimeout(hide, 1500);

    return () => {
      document.removeEventListener('DOMContentLoaded', hide);
      window.clearTimeout(safetyTimer);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [isFallback]);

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
          width="100"
          height="31"
          loading="eager"
          decoding="sync"
        />
      </div>
      <span className="preloader__line" aria-hidden="true" />
    </div>
  );
}
