import { useEffect } from "react";
import { CirclePlay, X } from "lucide-react";
import { bannedVideo } from "../../data/asupData.js";
export default function VideoModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("body--modal-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("body--modal-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="video-modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="video-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
      >
        <div className="video-modal__heading">
          <div>
            <p className="eyebrow">A closer look</p>
            <h2 id="video-modal-title">Made for everyday service</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close video"
          >
            <X size={21} />
          </button>
        </div>
        <video
          className="video-modal__player"
          src={bannedVideo}
          controls
          autoPlay
          playsInline
          preload="none"
          aria-label="Sample video"
        />
        <p className="video-modal__note">
          <CirclePlay size={15} /> This public sample clip is not ASUP
          manufacturing footage. Contact ASUP for a factory walkthrough.
        </p>
      </section>
    </div>
  );
}
