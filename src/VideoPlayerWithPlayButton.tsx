import { useState, useRef } from 'react';
import { Play } from 'lucide-react';

interface VideoPlayerWithPlayButtonProps {
  src: string;
  poster?: string;
  className?: string;
}

export default function VideoPlayerWithPlayButton({
  src,
  poster,
  className = ""
}: VideoPlayerWithPlayButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleStartPlay = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn("Video playback was prevented:", err);
          // If browser policy blocked unmuted autoplay, try setting volume or playing
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
          setIsPlaying(true);
        });
    }
  };

  const handlePause = () => {
    // Keep controls active even when paused so user can resume easily
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div 
      className={`w-full max-w-4xl mx-auto aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 sm:border-8 border-gray-900 bg-black relative select-none ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={isPlaying}
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={handlePause}
        onEnded={handleEnded}
        className="w-full h-full object-contain bg-black"
      >
        Your browser does not support the video tag.
      </video>

      {/* Big Red Play Button Overlay */}
      {!isPlaying && (
        <div
          onClick={handleStartPlay}
          onTouchEnd={handleStartPlay}
          role="button"
          tabIndex={0}
          aria-label="Play video"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center cursor-pointer bg-black/30 hover:bg-black/15 transition-all duration-300 group"
        >
          {/* Animated Big Red Button */}
          <div className="relative flex items-center justify-center">
            {/* Outer Pulsing Ping Ring */}
            <div className="absolute -inset-3 sm:-inset-4 rounded-full bg-red-600/50 animate-ping pointer-events-none" />
            
            {/* Soft Ambient Glow */}
            <div className="absolute -inset-2 rounded-full bg-red-500/70 blur-md pointer-events-none" />

            {/* Red Button Body */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-red-700 via-red-600 to-rose-500 shadow-[0_0_40px_rgba(220,38,38,0.8)] border-2 sm:border-4 border-white/90 flex items-center justify-center transform group-hover:scale-110 group-active:scale-95 transition-transform duration-200">
              <Play className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 text-white fill-white translate-x-1 drop-shadow-md" />
            </div>
          </div>

          {/* Subtitle / Action Callout */}
          <div className="mt-4 px-5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 shadow-xl group-hover:bg-red-600/90 transition-colors duration-200">
            <span className="text-white text-xs sm:text-sm font-black tracking-widest uppercase">
              CLICK TO PLAY
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
