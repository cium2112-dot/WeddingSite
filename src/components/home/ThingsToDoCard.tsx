"use client";

import { useRef, useState } from "react";

export function ThingsToDoCard({
  name,
  description,
  video,
}: {
  name: string;
  description: string;
  video?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function start() {
    if (!video) return;
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  }

  function stop() {
    if (!video) return;
    setPlaying(false);
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
  }

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-sage-200 bg-cream-50 p-5"
      onMouseEnter={start}
      onMouseLeave={stop}
      onTouchStart={start}
      onTouchEnd={stop}
    >
      {video && (
        <>
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            className={`absolute inset-0 bg-ink-900/55 transition-opacity duration-500 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      )}

      <div className="relative">
        <div className="flex items-center gap-2">
          <p className={`font-display text-lg transition-colors ${playing ? "text-cream-50" : "text-sage-800"}`}>
            {name}
          </p>
          {video && (
            <span
              className={`flex h-5 w-5 flex-none items-center justify-center rounded-full transition-colors ${
                playing ? "bg-cream-50/20 text-cream-50" : "bg-sage-100 text-sage-600"
              }`}
              aria-hidden="true"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7Z" />
              </svg>
            </span>
          )}
        </div>
        <p className={`mt-1 transition-colors ${playing ? "text-cream-100" : "text-sage-600"}`}>{description}</p>
        {video && (
          <p
            className={`mt-2 text-xs tracking-wide uppercase transition-opacity ${
              playing ? "opacity-0" : "text-sage-400 opacity-100 group-hover:opacity-0"
            }`}
          >
            Hover to preview
          </p>
        )}
      </div>
    </div>
  );
}
