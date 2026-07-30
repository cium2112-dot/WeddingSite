"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Media = { type: "video" | "image"; src: string; w: number; h: number };

function posterFor(src: string) {
  const base = src.split("/").pop()!.replace(/\.[^.]+$/, "");
  return `/images/things-to-do/poster-${base}.jpg`;
}

export function ThingsToDoCard({
  name,
  description,
  media,
}: {
  name: string;
  description: string;
  media: Media;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const isVideo = media.type === "video";

  function start() {
    if (!isVideo) return;
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  }

  function stop() {
    if (!isVideo) return;
    setPlaying(false);
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
  }

  const still = isVideo ? posterFor(media.src) : media.src;

  return (
    <div
      className="group relative aspect-[3/2] overflow-hidden rounded-2xl shadow-sm shadow-ink-900/10"
      onMouseEnter={start}
      onMouseLeave={stop}
      onTouchStart={start}
      onTouchEnd={stop}
    >
      {/* Media fills the box; text sits on top over a gradient. */}
      <Image
        src={still}
        alt={name}
        fill
        sizes="(min-width: 768px) 40rem, 90vw"
        className={`object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVideo ? "" : "group-hover:scale-[1.05]"
        } ${playing ? "opacity-0" : "opacity-100"}`}
      />
      {isVideo && (
        <video
          ref={videoRef}
          src={media.src}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />

      {isVideo && (
        <span
          className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink-900/40 text-cream-50 backdrop-blur-sm transition-opacity duration-300 ${
            playing ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7Z" />
          </svg>
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="font-display text-2xl text-cream-50">{name}</p>
        <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-cream-100/85">{description}</p>
      </div>
    </div>
  );
}
