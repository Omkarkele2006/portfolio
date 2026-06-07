import React, { useEffect, useRef, useState } from 'react';
import styles from './EngineeringLog.module.css';

const LogEntry = ({ entry }) => {
  const cardRef = useRef(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Animation logic for the card reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  // Cleanup zoom state when closing lightbox
  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setIsZoomed(false);
  };

  const toggleZoom = (e) => {
    e.stopPropagation(); // Prevents closing the overlay when clicking the image
    setIsZoomed(!isZoomed);
  };

  const formattedDate = new Date(entry.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).toUpperCase();

  return (
    <>
      <article ref={cardRef} className={styles.entryCard}>
        {entry.mediaUrl && (
          <div 
            className={styles.mediaContainer} 
            onClick={() => setIsLightboxOpen(true)}
          >
            {entry.mediaType === 'video' ? (
              <video src={entry.mediaUrl} autoPlay loop muted className={styles.mediaItem} />
            ) : (
              <img src={entry.mediaUrl} alt={entry.title} className={styles.mediaItem} />
            )}
          </div>
        )}
        
        <div className={styles.entryContent}>
          <time className={styles.entryDate}>LOGGED {formattedDate}</time>
          <h3 className={styles.entryTitle}>{entry.title}</h3>
          <p className={styles.entryText}>{entry.content}</p>
        </div>
      </article>

      {/* Lightbox Overlay */}
      {isLightboxOpen && (
        <div className={styles.lightboxOverlay} onClick={closeLightbox}>
          <button className={styles.lightboxClose} onClick={closeLightbox}>
            ✕
          </button>
          <div className={styles.lightboxContent}>
            {entry.mediaType === 'video' ? (
              <video 
                src={entry.mediaUrl} 
                controls 
                autoPlay 
                className={styles.lightboxMedia} 
                onClick={(e) => e.stopPropagation()} 
              />
            ) : (
              <img 
                src={entry.mediaUrl} 
                alt={entry.title} 
                className={`${styles.lightboxMedia} ${isZoomed ? styles.zoomed : ''}`}
                onClick={toggleZoom}
                onDoubleClick={toggleZoom}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default LogEntry;