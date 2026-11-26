// The envelope-opening scene, shared by the online invitation and the email's
// animated GIF (scripts/invite-gif/render.mjs) so the two can't drift apart.
// Plain DOM with no imports: a fixed 600×780 stage drawn for any moment `t`.
// Fonts come from the --scene-serif and --scene-sans CSS variables.

export const STAGE_W = 600;
export const STAGE_H = 780;
/** Seconds from the closed envelope to the finished invitation. */
export const DURATION = 3.45;

export type SceneText = {
  art: string;
  coupleNames: string;
  forLine: string;
  dateLine: string;
  venueName: string;
};

const ENV = { x: 40, y: 390, w: 520, h: 340 };
const FLAP_H = 224;
// The card: tucked inside, drawn partly out, then centred on its own.
const CARD_IN = { x: 93, y: 410, s: 0.9 };
const CARD_UP = { x: 93, y: 128, s: 0.9 };
const CARD_END = { x: 70, y: 70, s: 1 };

const FLAP = "M0 0H520L279 208Q260 224 241 208Z";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A gently irregular outline, like poured wax. */
function waxPath() {
  const points = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const r = 45 + Math.sin(a * 7 + 0.6) * 1.1 + Math.sin(a * 3 + 1.9) * 1.9 + Math.sin(a * 2) * 0.8;
    return `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
  });
  return `M${points.join("L")}Z`;
}

const box = (x: number, y: number, w: number, h: number, extra = "") =>
  `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}`;
const gradient = (id: string, stops: [number, string][], x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;
const line = (text: string, top: number, style: string) =>
  `<div style="position:absolute;left:0;right:0;top:${top}px;white-space:nowrap;${style}">${text}</div>`;

export function sceneMarkup(text: SceneText) {
  const serif = "font-family:var(--scene-serif),Georgia,serif;";
  const sans = "font-family:var(--scene-sans),Arial,sans-serif;font-weight:700;text-transform:uppercase;";
  const light = "font-weight:300;font-style:italic;";
  const svg = (w: number, h: number, body: string) =>
    `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;display:block;overflow:visible">${body}</svg>`;

  const head = `<div data-part="head" style="${box(0, 122, STAGE_W, 190, "z-index:1;")}">
    ${line("You&#39;re invited", 0, `${sans}font-size:14px;letter-spacing:7px;padding-left:7px;color:#a87d1c;`)}
    ${line(esc(text.coupleNames), 28, `${light}font-size:66px;line-height:1.25;`)}
    ${line(esc(text.forLine), 132, "font-weight:300;font-size:21px;color:#6d805a;")}
  </div>`;

  // Inside of the envelope: a plain champagne lining.
  const back = `<div data-part="back" style="${box(ENV.x, ENV.y, ENV.w, ENV.h, "z-index:1;border-radius:8px;box-shadow:0 34px 46px -24px rgba(38,48,31,.5),0 8px 18px -10px rgba(38,48,31,.35);")}">
    ${svg(ENV.w, ENV.h, `<defs>${gradient("sc-inside", [[0, "#d2bb80"], [0.6, "#b9a066"], [1, "#9c844e"]])}</defs>
      <rect width="520" height="340" rx="8" fill="url(#sc-inside)"/>`)}
  </div>`;

  const seal = `<div data-part="seal" style="${box(212, 164, 96, 96, "filter:drop-shadow(0 5px 5px rgba(24,30,14,.45));")}">
    ${svg(100, 100, `<defs>
        <radialGradient id="sc-wax" cx=".36" cy=".3" r=".78">
          <stop offset="0" stop-color="#f1da9a"/><stop offset=".5" stop-color="#c39b37"/><stop offset="1" stop-color="#85620f"/>
        </radialGradient>
      </defs>
      <path d="${waxPath()}" fill="url(#sc-wax)"/>
      <circle cx="50" cy="51.5" r="32" fill="none" stroke="#6f5009" stroke-opacity=".55" stroke-width="2"/>
      <circle cx="50" cy="50" r="32" fill="none" stroke="#fbeab4" stroke-opacity=".75" stroke-width="1.2"/>
      <text x="50" y="59.5" text-anchor="middle" font-size="26" font-style="italic" fill="#6f5009" fill-opacity=".65" style="${serif}">B&amp;C</text>
      <text x="50" y="58" text-anchor="middle" font-size="26" font-style="italic" fill="#fff4d2" style="${serif}">B&amp;C</text>`).replace('width="100" height="100"', 'width="96" height="96"')}
  </div>`;

  const flap = `<div data-part="flap" style="${box(ENV.x, ENV.y, ENV.w, FLAP_H, "perspective:1500px;")}">
    <div data-part="hinge" style="position:absolute;inset:0;transform-origin:50% 0;">
      <div data-part="front" style="position:absolute;inset:0;">
        <div style="position:absolute;inset:0;filter:drop-shadow(0 5px 7px rgba(22,30,12,.34));">
          ${svg(ENV.w, FLAP_H, `<defs>${gradient("sc-flap", [[0, "#4a5a35"], [1, "#6a7d50"]])}</defs>
            <path d="${FLAP}" fill="url(#sc-flap)"/>
            <path d="M3 1L241 206.5Q260 222 279 206.5L517 1" fill="none" stroke="#e3c983" stroke-opacity=".7" stroke-width="1.3"/>
            <path data-part="frontShade" d="${FLAP}" fill="#172008" opacity="0"/>`)}
        </div>
        ${seal}
      </div>
      <div data-part="lining" style="position:absolute;inset:0;">
        ${svg(ENV.w, FLAP_H, `<defs>${gradient("sc-lining", [[0, "#cdb577"], [0.55, "#e2d099"], [1, "#f3e8c6"]])}</defs>
          <path d="${FLAP}" fill="url(#sc-lining)"/>
          <path d="M30 10H490L270 197Q260 205 250 197Z" fill="none" stroke="#fffaE8" stroke-opacity=".85" stroke-width="1.2"/>
          <path data-part="liningShade" d="${FLAP}" fill="#3d3009" opacity="0"/>`)}
      </div>
    </div>
  </div>`;

  const card = `<div data-part="clip" style="${box(0, 0, STAGE_W, ENV.y + ENV.h, "overflow:hidden;z-index:3;")}">
    <div data-part="card" style="${box(0, 0, 460, 640, "transform-origin:0 0;background:#fffdf7;border-radius:3px;")}">
      <div style="${box(14, 14, 432, 262, `background:url('${text.art}') -150px -62px / 610px auto;`)}"></div>
      <div style="${box(14, 196, 432, 81, "background:linear-gradient(rgba(255,253,247,0),#fffdf7);")}"></div>
      <div style="position:absolute;inset:9px;border:1.5px solid #d6b968;"></div>
      <div style="position:absolute;inset:13px;border:1px solid rgba(214,185,104,.4);"></div>
      ${line("You are warmly invited", 297, `${sans}font-size:12px;letter-spacing:5px;padding-left:5px;color:#a87d1c;`)}
      ${line("to celebrate the wedding of", 326, `${light}font-size:19px;color:#6d805a;`)}
      ${line(esc(text.coupleNames), 357, `${light}font-size:60px;line-height:1.25;`)}
      <div style="${box(150, 462, 70, 1, "background:linear-gradient(90deg,rgba(214,185,104,0),#c9a748);")}"></div>
      <div style="${box(226, 458, 8, 8, "background:#c9a748;transform:rotate(45deg);")}"></div>
      <div style="${box(240, 462, 70, 1, "background:linear-gradient(90deg,#c9a748,rgba(214,185,104,0));")}"></div>
      ${line(esc(text.dateLine), 490, "font-size:26px;color:#26301f;")}
      ${line(esc(text.venueName), 543, `${sans}font-size:13px;letter-spacing:5px;padding-left:5px;color:#4c5c3a;`)}
      ${line("Llangollen, Wales", 572, "font-weight:300;font-size:17px;color:#6d805a;")}
    </div>
  </div>`;

  const pocket = `<div data-part="pocket" style="${box(ENV.x, ENV.y, ENV.w, ENV.h, "z-index:4;filter:drop-shadow(0 -3px 7px rgba(28,36,16,.22));")}">
    <div style="position:absolute;inset:0;border-radius:8px;overflow:hidden;">
      ${svg(ENV.w, ENV.h, `<defs>
          ${gradient("sc-left", [[0, "#5e7145"], [1, "#4c5d37"]], 1, 0)}
          ${gradient("sc-right", [[0, "#465532"], [1, "#556740"]], 1, 0)}
          ${gradient("sc-bottom", [[0, "#617548"], [1, "#47562f"]])}
        </defs>
        <path d="M0 0L268 200L0 340Z" fill="url(#sc-left)"/>
        <path d="M520 0L252 200L520 340Z" fill="url(#sc-right)"/>
        <path d="M0 0L262 195.5M520 0L258 195.5" fill="none" stroke="#e3c983" stroke-opacity=".6" stroke-width="1.2"/>
        <path d="M-2 342L236 180Q260 164 284 180L522 342Z" fill="url(#sc-bottom)" style="filter:drop-shadow(0 -3px 5px rgba(18,26,8,.34))"/>
        <path d="M0 340L236 180Q260 164 284 180L520 340" fill="none" stroke="#e3c983" stroke-opacity=".7" stroke-width="1.2"/>`)}
    </div>
  </div>`;

  return `<div style="position:relative;width:${STAGE_W}px;height:${STAGE_H}px;overflow:hidden;text-align:center;color:#384529;${serif}">${head}${back}${flap}${card}${pocket}</div>`;
}

/** Returns a function that draws the scene (inside `root`) at `t` seconds. */
export function createScene(root: HTMLElement) {
  const part = (name: string) => root.querySelector(`[data-part="${name}"]`) as HTMLElement;
  const [head, back, flap, hinge, front, frontShade, lining, liningShade, seal, clip, card, pocket] = [
    "head", "back", "flap", "hinge", "front", "frontShade", "lining", "liningShade", "seal", "clip", "card", "pocket",
  ].map(part);

  return (t: number) => {
    const press = Math.sin(Math.PI * span(t, 0, 0.36));
    const fade = ease(span(t, 0.2, 0.95));
    const open = ease(span(t, 0.25, 1.4));
    const rise = ease(span(t, 1.14, 2.28));
    const leave = ease(span(t, 2.24, DURATION));

    head.style.opacity = String(1 - fade);
    head.style.transform = `translateY(${-14 * fade}px)`;
    seal.style.transform = `scale(${1 + 0.07 * press})`;

    // The flap swings up; past upright we see its lining, behind the card.
    const angle = 180 * open;
    const opened = angle > 90;
    const tilt = Math.sin((angle * Math.PI) / 180);
    hinge.style.transform = `rotateX(${angle}deg)`;
    front.style.display = opened ? "none" : "block";
    lining.style.display = opened ? "block" : "none";
    frontShade.setAttribute("opacity", String(0.3 * tilt));
    liningShade.setAttribute("opacity", String(0.28 * tilt));
    flap.style.zIndex = opened ? "2" : "5";

    // The envelope drops away and fades, leaving the invitation.
    const drop = 500 * leave;
    const gone = 1 - ease(span(leave, 0.3, 0.85));
    for (const el of [back, flap, pocket]) {
      el.style.transform = `translateY(${drop}px)`;
      el.style.opacity = String(gone);
      el.style.visibility = gone <= 0 ? "hidden" : "visible";
    }
    clip.style.height = `${ENV.y + ENV.h + drop}px`;

    const from = leave > 0 ? CARD_UP : CARD_IN;
    const to = leave > 0 ? CARD_END : CARD_UP;
    const p = leave > 0 ? leave : rise;
    card.style.transform = `translate(${mix(from.x, to.x, p)}px, ${mix(from.y, to.y, p)}px) scale(${mix(from.s, to.s, p)})`;
    card.style.visibility = open > 0.5 ? "visible" : "hidden";
    const lift = Math.max(rise * 0.5, leave);
    card.style.boxShadow = `0 ${mix(4, 22, lift)}px ${mix(14, 48, lift)}px -8px rgba(38,48,31,${mix(0.3, 0.34, lift)})`;
  };
}
