// Renders public/images/invite/envelope-open.gif: the envelope that opens at
// the top of the invitation email. The drawing itself lives in
// src/components/invite/envelope-scene.ts. Re-run after changing it, or the
// date or venue below:
//   node scripts/invite-gif/render.mjs
// Needs Microsoft Edge (or set BROWSER to a Chromium binary) and ffmpeg.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildSync } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const browser = process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const out = join(root, "public/images/invite/envelope-open.gif");

const W = 600;
const H = 780;
const FPS = 100 / 6; // GIF delays are whole hundredths of a second
const HOLD_CLOSED = 1.3; // seconds before anything moves
const COLS = 6;
const ROWS = 5; // frames per screenshot are kept modest for the browser

const work = mkdtempSync(join(tmpdir(), "invite-gif-"));
// Smoothing away the watercolour grain makes the GIF much smaller.
const art = join(work, "art.png");
execFileSync("ffmpeg", [
  "-y", "-v", "error", "-i", join(root, "public/images/hero.png"),
  "-vf", "scale=1220:-2:flags=lanczos,nlmeans=s=6:p=7:r=9", art,
]);

const TEXT = {
  art: pathToFileURL(art).href,
  coupleNames: "Beth & Callum",
  forLine: "have something special for you",
  dateLine: "Monday 24th May 2027",
  venueName: "Tyn D\u0175r Hall",
};

const scene = buildSync({
  entryPoints: [join(root, "src/components/invite/envelope-scene.ts")],
  bundle: true,
  format: "iife",
  globalName: "Scene",
  write: false,
}).outputFiles[0].text;
// The scene's length, read from the same source the page uses.
const DURATION = new Function(`${scene}; return Scene.DURATION;`)();
const FRAMES = Math.ceil(DURATION * FPS) + 1;

const page_ = (start) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Karla:wght@700&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--scene-serif:'Fraunces';--scene-sans:'Karla'}
body{width:${W * COLS}px;display:flex;flex-wrap:wrap;align-content:flex-start;background:#fbf6ea}
section{width:${W}px;height:${H}px;overflow:hidden;background:#fbf6ea}
</style>
<body></body>
<script>${scene}</script>
<script>
for (let n = ${start}; n < ${start + COLS * ROWS}; n++) {
  const frame = document.createElement("section");
  document.body.appendChild(frame);
  if (n >= ${FRAMES}) continue;
  frame.innerHTML = Scene.sceneMarkup(${JSON.stringify(TEXT)});
  // Each frame needs its own gradient ids, or hidden frames break the others.
  frame.innerHTML = frame.innerHTML.replace(/sc-([a-z]+)/g, "sc" + n + "-$1");
  Scene.createScene(frame)(n / ${FPS});
}
</script>`;

try {
  const sheets = Math.ceil(FRAMES / (COLS * ROWS));
  for (let i = 0; i < sheets; i++) {
    const html = join(work, `frames${i}.html`);
    const png = join(work, `sheet${i}.png`);
    writeFileSync(html, page_(i * COLS * ROWS));
    execFileSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--allow-file-access-from-files",
        `--user-data-dir=${join(work, `profile${i}`)}`,
        `--window-size=${W * COLS},${H * ROWS + 200}`,
        "--virtual-time-budget=20000",
        `--screenshot=${png}`,
        pathToFileURL(html).href,
      ],
      { stdio: "ignore" }
    );
    execFileSync("ffmpeg", [
      "-y", "-v", "error", "-i", png,
      "-vf", `crop=${W * COLS}:${H * ROWS}:0:0,untile=${COLS}x${ROWS}`,
      "-start_number", String(i * COLS * ROWS), "-fps_mode", "passthrough",
      join(work, "frame%03d.png"),
    ]);
  }

  mkdirSync(dirname(out), { recursive: true });
  const filter =
    `trim=end_frame=${FRAMES},` +
    // First frame (the closed envelope) is held, then the movement plays.
    `setpts='if(eq(N,0),0,(${HOLD_CLOSED}+(N-1)/${FPS})/TB)',split[a][b];` +
    `[a]palettegen=max_colors=256:stats_mode=full:reserve_transparent=1[p];` +
    `[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;
  // -loop -1: play once and rest on the open invitation.
  execFileSync("ffmpeg", [
    "-y", "-v", "error", "-framerate", String(FPS), "-i", join(work, "frame%03d.png"),
    "-filter_complex", filter, "-fps_mode", "vfr", "-loop", "-1", "-final_delay", "500", out,
  ]);
  console.log(`${out}: ${FRAMES} frames, ${(statSync(out).size / 1024 / 1024).toFixed(2)} MB`);
  // KEEP=<folder> also saves the full-quality frames, for checking the design.
  if (process.env.KEEP) cpSync(work, process.env.KEEP, { recursive: true, filter: (f) => !f.includes("profile") });
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
