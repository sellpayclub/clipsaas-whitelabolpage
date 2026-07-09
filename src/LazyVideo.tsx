import React, { useEffect, useRef, useState } from 'react';

export default function LazyVideo({ src, className, videoClassName, ...props }: any) {
  const [hasLoaded, setHasLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setHasLoaded(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      });
    }, { rootMargin: "200px" });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className || "w-full"}>
      {hasLoaded && (
        <video
          ref={videoRef}
          src={src}
          className={videoClassName || "w-full h-full object-cover"}
          muted
          playsInline
          autoPlay
          loop
          preload="none"
          {...props}
        />
      )}
    </div>
  );
}
