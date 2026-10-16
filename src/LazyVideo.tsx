import React, { useEffect, useRef } from 'react';

export default function LazyVideo({ src, className, videoClassName, ...props }: any) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React bug workaround: JSX muted attribute does not set DOM property
    video.muted = true;
    video.defaultMuted = true;

    const playVideo = () => {
      video.play().catch(() => {});
    };

    // Attempt playback immediately
    playVideo();

    // IntersectionObserver to pause when off-screen and play when on-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playVideo();
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: '300px' }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <div className={className || 'w-full relative overflow-hidden'}>
      <video
        ref={videoRef}
        src={src}
        className={videoClassName || 'w-full h-full object-cover bg-black'}
        muted
        playsInline
        autoPlay
        loop
        preload="auto"
        {...props}
      />
    </div>
  );
}
