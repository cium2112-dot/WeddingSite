// Renders public/images/invite/envelope-open.gif: the envelope that opens at
// the top of the invitation email. Re-run after changing the date or venue:
//   node scripts/invite-gif/render.mjs
// Needs Microsoft Edge (or set BROWSER to a Chromium binary) and ffmpeg.
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const browser = process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const hero = pathToFileURL(join(root, "public/images/hero.png")).href;
const out = join(root, "public/images/invite/envelope-open.gif");

const W = 600;
const H = 780;
const COLS = 6;
const FPS = 14;
const HOLD_CLOSED = 1.4; // seconds before anything moves
// Frames per movement: seal lifts, flap opens, card rises, card comes forward.
const PHASES = [7, 15, 17, 15];
const FRAMES = 1 + PHASES.reduce((a, b) => a + b, 0);
const ROWS = Math.ceil(FRAMES / COLS);

const html = `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300&family=Karla:wght@600;700&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W * COLS}px;display:flex;flex-wrap:wrap;background:#fbf6ea}
.frame{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#fbf6ea;font-family:Fraunces,Georgia,serif;color:#384529;text-align:center}
.frame div{position:absolute}
.eyebrow{font-family:Karla,Arial,sans-serif;font-weight:700;text-transform:uppercase;color:#a87d1c}
.head{left:0;width:100%;top:128px}
.head p:nth-child(1){font-size:14px;letter-spacing:7px}
.head p:nth-child(2){margin-top:18px;font-size:68px;font-style:italic;font-weight:300}
.head p:nth-child(3){margin-top:12px;font-size:20px;font-weight:300;color:#7c8f63}
.env{left:50px;width:500px;height:330px}
.back{border-radius:6px;background:linear-gradient(rgba(38,48,31,.28),rgba(38,48,31,.05)),url("${hero}") -40px -560px/760px auto;box-shadow:0 26px 40px -14px rgba(38,48,31,.42)}
.flap{left:0;top:0;width:500px;height:202px;transform-origin:50% 0}
.flap svg{position:absolute;inset:0;overflow:visible}
.liner{inset:0;clip-path:polygon(0 0,100% 0,53% 96%,50% 100%,47% 96%);background:#e9dec0}
.liner i{position:absolute;inset:0 14px 14px 14px;clip-path:polygon(0 0,100% 0,53% 96%,50% 100%,47% 96%);background:url("${hero}") -90px -590px/760px auto;transform:scaleY(-1)}
.seal{left:206px;top:152px;width:88px;height:88px;border-radius:48% 52% 50% 50%/52% 48% 52% 48%;background:radial-gradient(circle at 34% 30%,#e8cd86,#b8891f 52%,#80600f);box-shadow:0 6px 12px rgba(20,26,15,.45)}
.seal span{position:absolute;inset:9px;display:flex;align-items:center;justify-content:center;border:1.5px solid rgba(255,246,214,.55);border-radius:50%;font-style:italic;font-size:23px;color:#fff6da;text-shadow:0 1px 2px rgba(80,55,5,.7)}
.card{width:460px;height:640px;transform-origin:0 0;background:#fffdf7;box-shadow:0 14px 34px rgba(38,48,31,.3)}
.card .art{left:14px;top:14px;width:432px;height:262px;background:url("${hero}") -150px -62px/610px auto}
.card .art:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 70%,#fffdf7)}
.card .border{inset:9px;border:1.5px solid #d9bd72}
.card .t{left:0;width:100%}
</style>
<body></body>
<script>
const phases=${JSON.stringify(PHASES)};
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const mix=(a,b,t)=>a+(b-a)*t;
for(let n=0;n<${FRAMES};n++){
  // progress (0..1) through each movement at frame n
  let used=0;
  const [seal,flap,rise,front]=phases.map(len=>{const p=Math.min(1,Math.max(0,(n-used)/len));used+=len;return ease(p)});
  const drop=190*front, envTop=420+drop;
  const angle=180*flap, open=angle>90;
  const s=mix(.64,1,front);
  const left=300-230*s;
  const top=front>0?mix(6,48,front):mix(432,6,rise);
  const clip=front>0||rise>=1?0:Math.max(0,640-(750-top)/s);
  const frame=document.createElement("section");
  frame.className="frame";
  frame.innerHTML=\`
  <div class="head" style="opacity:\${Math.max(0,1-seal*.35-flap*2)}"><p class="eyebrow">You're invited</p><p>Beth &amp; Callum</p><p>have something special for you</p></div>
  <div class="env back" style="top:\${envTop}px;z-index:1"></div>
  <div class="env" style="top:\${envTop}px;z-index:\${open?2:5};perspective:1400px">
    <div class="flap" style="transform:rotateX(\${angle}deg)">\${open
      ?'<div class="liner"><i></i></div>'
      :'<svg width="500" height="202"><defs><linearGradient id="f'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5a37"/><stop offset="1" stop-color="#67794f"/></linearGradient></defs><path d="M0 0H500L266 192Q250 204 234 192Z" fill="url(#f'+n+')" stroke="#d9bd72" stroke-width="1.5"/></svg>'}</div>
  </div>
  <div class="env" style="top:\${envTop}px;z-index:4">
    <svg width="500" height="330" style="display:block">
      <path d="M0 0L262 188L0 330Z" fill="#56683f"/><path d="M500 0L238 188L500 330Z" fill="#506139"/>
      <path d="M0 330L232 168Q250 156 268 168L500 330Z" fill="#4c5c3a" stroke="#d9bd72" stroke-opacity=".75" stroke-width="1.2"/>
      <path d="M0 0L238 171M500 0L262 171" stroke="#d9bd72" stroke-opacity=".45" fill="none"/>
    </svg>
  </div>
  <div class="env" style="top:\${envTop}px;z-index:6;height:0"><div class="seal" style="opacity:\${1-seal};transform:translateY(\${-18*seal}px) scale(\${1+.35*seal})"><span>B&amp;C</span></div></div>
  <div class="card" style="left:\${left}px;top:\${top}px;transform:scale(\${s});z-index:\${front>0?7:3};clip-path:\${clip?'inset(0 0 '+clip+'px 0)':'none'};opacity:\${flap>.5?1:0}">
    <div class="art"></div><div class="border"></div>
    <div class="t eyebrow" style="top:297px;font-size:12px;letter-spacing:5px">You are warmly invited</div>
    <div class="t" style="top:327px;font-size:19px;font-style:italic;font-weight:300;color:#7c8f63">to celebrate the wedding of</div>
    <div class="t" style="top:362px;font-size:62px;font-style:italic;font-weight:300">Beth &amp; Callum</div>
    <div class="t" style="top:456px;font-size:15px;letter-spacing:6px;color:#d9bd72">&#8212;&#8212;&#8212; &#10087; &#8212;&#8212;&#8212;</div>
    <div class="t" style="top:496px;font-size:26px;color:#26301f">Monday 24th May 2027</div>
    <div class="t eyebrow" style="top:547px;font-size:13px;letter-spacing:5px;color:#4c5c3a">Tyn D\\u0175r Hall</div>
    <div class="t" style="top:574px;font-size:17px;font-weight:300;color:#7c8f63">Llangollen, Wales</div>
  </div>\`;
  document.body.appendChild(frame);
}
</script>`;

const work = mkdtempSync(join(tmpdir(), "invite-gif-"));
try {
  const page = join(work, "frames.html");
  const sheet = join(work, "sheet.png");
  writeFileSync(page, html);
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--allow-file-access-from-files",
    `--user-data-dir=${join(work, "profile")}`,
    `--window-size=${W * COLS},${H * ROWS + 200}`,
    "--virtual-time-budget=20000",
    `--screenshot=${sheet}`,
    pathToFileURL(page).href,
  ]);

  mkdirSync(dirname(out), { recursive: true });
  const filter =
    `crop=${W * COLS}:${H * ROWS}:0:0,untile=${COLS}x${ROWS},trim=end_frame=${FRAMES},` +
    // First frame (the closed envelope) is held, then the movement plays.
    `setpts='if(eq(N,0),0,(${HOLD_CLOSED}+(N-1)/${FPS})/TB)',scale=540:-1:flags=lanczos,split[a][b];` +
    `[a]palettegen=max_colors=192:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;
  // -loop -1: play once and rest on the open invitation.
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", sheet, "-filter_complex", filter, "-fps_mode", "vfr", "-loop", "-1", "-final_delay", "500", out]);
  console.log(`${out}: ${FRAMES} frames, ${(statSync(out).size / 1024 / 1024).toFixed(2)} MB`);
  if (process.env.SHEET) execFileSync("ffmpeg", ["-y", "-v", "error", "-i", sheet, "-vf", "scale=1200:-1", process.env.SHEET]);
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
