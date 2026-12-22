import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { CATEGORY_VIDEO_SECTIONS, SITE_URL } from "../../data/asupData.js";
import "../../styles/category-video.css";

function toAbsoluteUrl(assetUrl) {
  if (!assetUrl) return SITE_URL;
  if (/^https?:\/\//i.test(assetUrl)) return assetUrl;
  return `${SITE_URL}${assetUrl.startsWith("/") ? "" : "/"}${assetUrl}`;
}

/**
 * Centered, lazy-loaded Video Inspiration showcase driven by CATEGORY_VIDEO_SECTIONS[categorySlug].
 */
export default function CategoryVideoSection({ categorySlug }) {
  const sectionData = CATEGORY_VIDEO_SECTIONS[categorySlug];
  const videoRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Reset playback state whenever the user switches category routes
  useEffect(() => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    setHasStarted(false);
    setIsPlaying(false);
  }, [categorySlug]);

  // Attach category-specific VideoObject JSON-LD structured data for Google Video SEO
  useEffect(() => {
    if (!sectionData) return undefined;

    const scriptId = "category-video-jsonld";
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: sectionData.title,
      description: sectionData.subtitle,
      thumbnailUrl: [toAbsoluteUrl(sectionData.posterImage)],
      contentUrl: toAbsoluteUrl(sectionData.videoSrc),
      uploadDate: sectionData.uploadDate || "2026-01-15",
      ...(sectionData.duration ? { duration: sectionData.duration } : {}),
      publisher: {
        "@type": "Organization",
        name: "ASUP",
        url: SITE_URL,
      },
    };

    scriptEl.textContent = JSON.stringify(structuredData);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [sectionData]);

  const handleTogglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setHasStarted(true);
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  if (!sectionData) return null;

  return (
    <section
      className="category-video"
      aria-labelledby="category-video-heading"
    >
      <div className="container category-video__inner">
        <header className="category-video__header">
          <p className="category-video__eyebrow">{sectionData.eyebrow}</p>
          <h2 id="category-video-heading" className="category-video__title">
            {sectionData.title}
          </h2>
          <p className="category-video__subtitle">{sectionData.subtitle}</p>
        </header>

        <figure className="category-video__figure">
          <div className="category-video__frame">
            <video
              ref={videoRef}
              key={categorySlug}
              className="category-video__player"
              poster={sectionData.posterImage}
              preload="none"
              playsInline
              controls={hasStarted}
              aria-label={sectionData.alt}
              onPlay={() => {
                setHasStarted(true);
                setIsPlaying(true);
              }}
              onPause={() => {
                if (!videoRef.current?.seeking) {
                  setIsPlaying(false);
                }
              }}
              onEnded={() => setIsPlaying(false)}
            >
              {sectionData.videoWebmSrc && (
                <source src={sectionData.videoWebmSrc} type="video/webm" />
              )}
              {sectionData.videoSrc && (
                <source src={sectionData.videoSrc} type="video/mp4" />
              )}
            </video>

            {!isPlaying && (
              <button
                type="button"
                className="category-video__play-btn"
                onClick={handleTogglePlay}
                aria-label={`Play video: ${sectionData.title}`}
              >
                <span className="category-video__play-icon" aria-hidden="true">
                  <Play size={28} fill="currentColor" strokeWidth={1.5} />
                </span>
              </button>
            )}
          </div>
          <figcaption className="sr-only">{sectionData.alt}</figcaption>
        </figure>
      </div>
    </section>
  );
}
