"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// The online version of the envelope in the invitation email, personalised and
// tap-to-open. Geometry mirrors scripts/invite-gif/render.mjs: a fixed
// 600×780 stage, scaled to fit the screen.
const STAGE_W = 600;
const STAGE_H = 780;
const ART = "/images/invite/painting.jpg";
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

// closed → flap opens → card rises → card comes forward → done
const STEPS = ["closed", "flap", "rise", "front", "done"] as const;
type Step = (typeof STEPS)[number];
const TIMINGS: [Step, number][] = [
  ["rise", 1600],
  ["front", 3000],
  ["done", 4200],
];

const tween = (props: string, seconds: number, delay = 0) =>
  props
    .split(",")
    .map((p) => `${p} ${seconds}s ${EASE} ${delay}s`)
    .join(",");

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
  const [step, setStep] = useState<Step>("closed");
  const [scale, setScale] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const timers = useRef<number[]>([]);

  const reached = (s: Step) => STEPS.indexOf(step) >= STEPS.indexOf(s);
  const opened = reached("flap");
  const done = step === "done";

  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const open = useCallback(() => {
    clearTimers();
    setStep("flap");
    timers.current = TIMINGS.map(([next, ms]) => window.setTimeout(() => setStep(next), ms));
  }, []);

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

  // Opens itself after a moment if the guest doesn't tap first.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const auto = window.setTimeout(() => (reduce ? setStep("done") : open()), reduce ? 0 : 2600);
    timers.current = [auto];
    return clearTimers;
  }, [open]);

  const front = reached("front");
  const cardTransform = front
    ? "translate(70px, 48px) scale(1)"
    : reached("rise")
      ? "translate(153px, 6px) scale(0.64)"
      : "translate(153px, 432px) scale(0.64)";
  const envelope: React.CSSProperties = {
    position: "absolute",
    left: 50,
    top: 420,
    width: 500,
    height: 330,
    transform: `translateY(${front ? 190 : 0}px)`,
    transition: tween("transform", 1.2),
  };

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
            className="absolute top-0 left-0 origin-top-left text-center font-display text-sage-800"
            style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale ?? 1})` }}
          >
            <div
              className="absolute inset-x-0 top-[110px] px-8"
              style={{ opacity: opened ? 0 : 1, transition: tween("opacity", 0.8, 0.2) }}
              aria-hidden={opened}
            >
              <p className="font-[family-name:var(--font-karla)] text-sm font-bold tracking-[0.5em] text-gold uppercase">
                You&apos;re invited
              </p>
              <p className="mt-4 text-[64px] leading-tight font-light italic">{coupleNames}</p>
              <p className="mt-5 text-[22px] leading-snug font-light text-sage-600">For {forNames}</p>
            </div>

            {/* Inside of the envelope */}
            <div
              style={{
                ...envelope,
                zIndex: 1,
                borderRadius: 6,
                background: `linear-gradient(rgba(38,48,31,.28),rgba(38,48,31,.05)), url(${ART}) -40px -560px / 760px auto`,
                boxShadow: "0 26px 40px -14px rgba(38,48,31,.42)",
              }}
            />

            {/* Top flap: sage outside, painted liner inside */}
            <div
              style={{
                ...envelope,
                height: 202,
                perspective: 1400,
                zIndex: opened ? 2 : 5,
                transition: `${tween("transform", 1.2)}, z-index 0s linear ${opened ? 0.9 : 0}s`,
              }}
            >
              <div
                className="absolute inset-0 origin-top"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${opened ? 180 : 0}deg)`,
                  transition: tween("transform", 1.2, 0.35),
                }}
              >
                <svg width="500" height="202" className="absolute inset-0 overflow-visible [backface-visibility:hidden]">
                  <defs>
                    <linearGradient id="flap-shade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#4a5a37" />
                      <stop offset="1" stopColor="#67794f" />
                    </linearGradient>
                  </defs>
                  <path d="M0 0H500L266 192Q250 204 234 192Z" fill="url(#flap-shade)" stroke="#d9bd72" strokeWidth="1.5" />
                </svg>
                <div
                  className="absolute inset-0 bg-cream-300 [backface-visibility:hidden]"
                  style={{ transform: "rotateX(180deg)", clipPath: "polygon(0 100%, 100% 100%, 53% 4%, 50% 0, 47% 4%)" }}
                >
                  <div
                    className="absolute inset-x-[14px] top-[14px] bottom-0"
                    style={{
                      clipPath: "polygon(0 100%, 100% 100%, 53% 4%, 50% 0, 47% 4%)",
                      background: `url(${ART}) -90px -590px / 760px auto`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* The card, clipped at the envelope's bottom edge */}
            <div
              className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden"
              style={{ height: 750, zIndex: front ? 7 : 3 }}
            >
              <div
                className="absolute top-0 left-0 h-[640px] w-[460px] origin-top-left bg-[#fffdf7] shadow-[0_14px_34px_rgba(38,48,31,0.3)]"
                style={{
                  transform: cardTransform,
                  opacity: opened ? 1 : 0,
                  transition: `${tween("transform", 1.3)}, opacity 0.3s linear ${opened ? 0.7 : 0}s`,
                }}
                aria-hidden={!done}
              >
                <div
                  className="absolute top-[14px] left-[14px] h-[262px] w-[432px]"
                  style={{
                    background: `linear-gradient(transparent 70%, #fffdf7), url(${ART}) -150px -62px / 610px auto`,
                  }}
                />
                <div className="absolute inset-[9px] border-[1.5px] border-[#d9bd72]" />
                <div className="absolute inset-x-0 top-[294px] px-6">
                  <p className="font-[family-name:var(--font-karla)] text-xs font-bold tracking-[0.42em] text-gold uppercase">
                    You are warmly invited
                  </p>
                  <p className="mt-2.5 text-[19px] font-light text-sage-500 italic">to celebrate the wedding of</p>
                  <p className="mt-1 text-[58px] leading-[1.3] font-light italic">{coupleNames}</p>
                  <p className="mt-2 text-[15px] tracking-[0.4em] text-[#d9bd72]">——— ❧ ———</p>
                  <p className="mt-3 text-[26px] text-ink-900">{dateLine}</p>
                  <p className="mt-3 font-[family-name:var(--font-karla)] text-[13px] font-bold tracking-[0.4em] text-sage-700 uppercase">
                    {venueName}
                  </p>
                  <p className="mt-1 text-[17px] font-light text-sage-500">Llangollen, Wales</p>
                </div>
              </div>
            </div>

            {/* Front pocket */}
            <div style={{ ...envelope, zIndex: 4 }}>
              <svg width="500" height="330" className="block">
                <path d="M0 0L262 188L0 330Z" fill="#56683f" />
                <path d="M500 0L238 188L500 330Z" fill="#506139" />
                <path d="M0 330L232 168Q250 156 268 168L500 330Z" fill="#4c5c3a" stroke="#d9bd72" strokeOpacity=".75" strokeWidth="1.2" />
                <path d="M0 0L238 171M500 0L262 171" stroke="#d9bd72" strokeOpacity=".45" fill="none" />
              </svg>
            </div>

            {/* Wax seal */}
            <div style={{ ...envelope, zIndex: 6, height: 0, pointerEvents: "none" }}>
              <div
                className="absolute top-[152px] left-[206px] flex h-[88px] w-[88px] items-center justify-center shadow-[0_6px_12px_rgba(20,26,15,0.45)]"
                style={{
                  borderRadius: "48% 52% 50% 50% / 52% 48% 52% 48%",
                  background: "radial-gradient(circle at 34% 30%, #e8cd86, #b8891f 52%, #80600f)",
                  opacity: opened ? 0 : 1,
                  transform: opened ? "translateY(-18px) scale(1.35)" : "none",
                  transition: tween("opacity,transform", 0.55),
                }}
              >
                <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-[1.5px] border-[rgba(255,246,214,0.55)] text-[23px] text-[#fff6da] italic [text-shadow:0_1px_2px_rgba(80,55,5,0.7)]">
                  B&amp;C
                </span>
              </div>
            </div>

            {!opened && (
              <button
                type="button"
                onClick={open}
                className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                aria-label={`Open the invitation for ${forNames}`}
              />
            )}
          </div>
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
              clearTimers();
              setStep("closed");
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
