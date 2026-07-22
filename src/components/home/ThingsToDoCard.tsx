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
  const isPortrait = media.h > media.w;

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

  return (
    <div
      className="group"
      onMouseEnter={start}
      onMouseLeave={stop}
      onTouchStart={start}
      onTouchEnd={stop}
    >
      {/* Media frame carries the file's real aspect ratio, so nothing is
          cropped. Portrait clips are capped and centred so they don't tower. */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-sage-100 shadow-sm shadow-ink-900/10 ${
          isPortrait ? "mx-auto w-full max-w-[19rem]" : "w-full"
        }`}
        style={{ aspectRatio: `${media.w} / ${media.h}` }}
      >
        {isVideo ? (
          <>
            <Image
              src={posterFor(media.src)}
              alt={name}
              fill
              sizes={isPortrait ? "(min-width: 640px) 19rem, 90vw" : "(min-width: 640px) 36rem, 90vw"}
              className={`object-cover transition-opacity duration-500 ${playing ? "opacity-0" : "opacity-100"}`}
            />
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
            <span
              className={`absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink-900/45 text-cream-50 backdrop-blur-sm transition-opacity duration-300 ${
                playing ? "opacity-0" : "opacity-100"
              }`}
              aria-hidden="true"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7Z" />
              </svg>
            </span>
          </>
        ) : (
          <Image
            src={media.src}
            alt={name}
            fill
            sizes={isPortrait ? "(min-width: 640px) 19rem, 90vw" : "(min-width: 640px) 36rem, 90vw"}
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="font-display text-xl text-sage-800">{name}</p>
        <p className="mx-auto mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-sage-600">{description}</p>
      </div>
    </div>
  );
}
