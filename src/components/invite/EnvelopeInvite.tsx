"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createScene, DURATION, sceneMarkup, STAGE_H, STAGE_W } from "./envelope-scene";

// The online version of the envelope in the invitation email, personalised and
// tap-to-open. The drawing is shared with the email GIF (envelope-scene.ts) and
// scaled here to fit the screen.
const ART = "/images/invite/painting.jpg";
const AUTO_OPEN_MS = 2600;

export function EnvelopeInvite({
  forNames,
  coupleNames,
  dateLine,
  venueName,
  children,
}: {
  forNames: string;
  coupleNames: string;
  dateLine: string;
  venueName: string;
  children: React.ReactNode;
}) {
  const [stage, setStage] = useState<"closed" | "opening" | "done">("closed");
  const [scale, setScale] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const draw = useRef<((t: number) => void) | null>(null);
  const timers = useRef<number[]>([]);
  const frame = useRef(0);
  const opened = stage !== "closed";
  const done = stage === "done";

  // Memoised so re-renders never reset the scene part-way through.
  const scene = useMemo(
    () => ({ __html: sceneMarkup({ art: ART, coupleNames, forLine: `For ${forNames}`, dateLine, venueName }) }),
    [coupleNames, forNames, dateLine, venueName]
  );

  const stop = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    cancelAnimationFrame(frame.current);
  }, []);

  const finish = useCallback(() => {
    stop();
    draw.current?.(DURATION);
    setStage("done");
  }, [stop]);

  const open = useCallback(() => {
    stop();
    setStage("opening");
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const t = (now - start) / 1000;
      if (t >= DURATION) return finish();
      draw.current?.(t);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    // Animation frames pause in background tabs; make sure it still finishes.
    timers.current = [window.setTimeout(finish, DURATION * 1000 + 600)];
  }, [finish, stop]);

  useEffect(() => {
    const fit = () => {
      const width = wrapRef.current?.clientWidth ?? STAGE_W;
      const byHeight = Math.max(0.45, (window.innerHeight - 90) / STAGE_H);
      setScale(Math.min(1, width / STAGE_W, byHeight));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Draw the closed envelope, then open it after a moment if not tapped first.
  useEffect(() => {
    if (!sceneRef.current) return;
    draw.current = createScene(sceneRef.current);
    draw.current(0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timers.current = [window.setTimeout(reduce ? finish : open, reduce ? 0 : AUTO_OPEN_MS)];
    return stop;
  }, [scene, open, finish, stop]);

  return (
    <>
      <div ref={wrapRef} className="mx-auto w-full max-w-[600px]">
        <div
          className="relative mx-auto overflow-hidden"
          style={{
            width: STAGE_W * (scale ?? 1),
            height: STAGE_H * (scale ?? 1),
            opacity: scale === null ? 0 : 1,
            transition: "opacity 0.8s ease",
          }}
        >
          <div
            ref={sceneRef}
            className="absolute top-0 left-0 origin-top-left [--scene-sans:var(--font-karla)] [--scene-serif:var(--font-fraunces)]"
            style={{ transform: `scale(${scale ?? 1})` }}
            aria-hidden="true"
            dangerouslySetInnerHTML={scene}
          />
          {!opened && (
            <button
              type="button"
              onClick={open}
              className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              aria-label={`Open the invitation for ${forNames}`}
            />
          )}
        </div>

        <p
          className="h-6 text-center text-[0.7rem] font-semibold tracking-[0.3em] text-sage-500 uppercase"
          aria-live="polite"
        >
          {!opened ? "Tap the envelope to open" : done ? "Scroll for the details ↓" : ""}
        </p>
      </div>

      <div
        className="transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          opacity: done ? 1 : 0,
          transform: done ? "none" : "translateY(24px)",
          visibility: done ? "visible" : "hidden",
        }}
      >
        {children}
        <div className="pb-12 text-center">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              stop();
              draw.current?.(0);
              setStage("closed");
              timers.current = [window.setTimeout(open, 1400)];
            }}
            className="cursor-pointer text-xs text-sage-500 underline underline-offset-4 hover:text-sage-800"
          >
            Open the envelope again
          </button>
        </div>
      </div>
    </>
  );
}
