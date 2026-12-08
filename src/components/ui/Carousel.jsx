import { useCarousel } from "@/hooks/useCarousel";
import { useScrollLock } from "@/hooks/useScrollLock";
import "@/styles/carousel.css";
import { useEffect, useRef, useState } from "react";

function Chevron({ flip }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Carousel({ images, title, thumbs = false, interval = 5000, className = "" }) {
  const { ref, index, running, go, next, prev, holdHandlers } = useCarousel(images.length, interval);
  const touchX = useRef(null);
  const dialogRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const many = images.length > 1;

  useScrollLock(lightboxIndex !== null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  return (
    <div
      ref={ref}
      className={`car ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") prev();
        if (event.key === "ArrowRight") next();
      }}
      {...holdHandlers}
    >
      <div className="car-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className={`car-image-trigger${i === index ? " is-active" : ""}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            aria-label={`Enlarge ${title} screenshot ${i + 1} of ${images.length}`}
            onClick={() => setLightboxIndex(i)}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className={i === index ? "is-active" : undefined}
            />
          </button>
        ))}
        {many && (
          <>
            <button className="car-arrow car-prev" onClick={prev} aria-label="Previous screenshot">
              <Chevron flip />
            </button>
            <button className="car-arrow car-next" onClick={next} aria-label="Next screenshot">
              <Chevron />
            </button>
            <div className="car-dots">
              {images.map((src, i) => (
                <button
                  key={src}
                  className={i === index ? "is-active" : undefined}
                  aria-label={`Show screenshot ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            {running && (
              <span key={index} className="car-progress" style={{ animationDuration: `${interval}ms` }} />
            )}
          </>
        )}
      </div>
      {thumbs && many && (
        <div className="car-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              className={i === index ? "is-active" : undefined}
              aria-label={`Show screenshot ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => go(i)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialogRef}
        className="car-lightbox"
        aria-label={`${title} screenshot`}
        onClose={() => setLightboxIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close();
        }}
      >
        {lightboxIndex !== null && (
          <>
            <button
              type="button"
              className="car-lightbox-close"
              aria-label="Close enlarged screenshot"
              onClick={() => dialogRef.current.close()}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <img
              src={images[lightboxIndex]}
              alt={`${title} screenshot ${lightboxIndex + 1} of ${images.length}`}
            />
          </>
        )}
      </dialog>
    </div>
  )
}