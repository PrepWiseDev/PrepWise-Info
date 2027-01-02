#!/usr/bin/env node
// Does the home page's preview video fill its frame? Reads the PIXELS, because
// the element box can be full size while the browser draws the picture tiny.
//
//   npm run build && node scripts/check-video-fill.mjs [--out <dir>] [--shots <dir>]
//   node scripts/check-video-fill.mjs --prove   # a shrunken picture must fail
//
// Needs Playwright with its WebKit and Chromium (not a dependency of the site):
// set PLAYWRIGHT_PATH to an installed copy if `playwright` does not resolve.
// It is not part of the deploy build. Exit 0 ok, 1 fault, 2 could not check.
//
// WebKit must also be playing the MP4: an iPad drew the WebM tiny, and no
// desktop engine or simulator reproduces that, so pixels alone cannot catch it.

import { createRequire } from "node:module";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const arg = (k) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : undefined);
const root = path.resolve(arg("--out") ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out"));
const shots = arg("--shots");
const prove = process.argv.includes("--prove");

const WIDTHS = [[390, 844], [768, 1024], [820, 1180], [1024, 768], [1180, 820], [1440, 900]];
// playing: the normal visit. refused: autoplay blocked (Low Power Mode), the
// poster shows. reduced: reduced motion, poster and a play button.
const STATES = ["playing", "refused", "reduced"];
const MIN_FILL = 0.9;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mp4": "video/mp4", ".webm": "video/webm", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml" };

function serve() {
  const server = createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(req.url.split("?")[0]));
    if (file.endsWith("/")) file += "index.html";
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) return res.writeHead(404).end();
    const data = readFileSync(file);
    const head = { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream", "accept-ranges": "bytes" };
    const m = /bytes=(\d+)-(\d*)/.exec(req.headers.range ?? "");
    if (!m) return res.writeHead(200, { ...head, "content-length": data.length }).end(data);
    const end = m[2] ? Math.min(Number(m[2]), data.length - 1) : data.length - 1;
    const part = data.subarray(Number(m[1]), end + 1);
    res.writeHead(206, { ...head, "content-range": `bytes ${m[1]}-${end}/${data.length}`, "content-length": part.length }).end(part);
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

// Share of the frame covered by the bounding box of pixels that differ from the
// frame's own dark background.
async function filled(scratch, png) {
  return scratch.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    // Inset past the border and rounded corners.
    const inset = Math.round(img.width * 0.04);
    const [w, h] = [img.width - 2 * inset, img.height - 2 * inset];
    const d = g.getImageData(inset, inset, w, h).data;
    let [x0, y0, x1, y1] = [w, h, -1, -1];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        // The picture's backdrop is light; the frame behind it is near black.
        if (d[i] + d[i + 1] + d[i + 2] < 300) continue;
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      }
    }
    return x1 < 0 ? 0 : ((x1 - x0 + 1) * (y1 - y0 + 1)) / (w * h);
  }, png.toString("base64"));
}

async function main() {
  if (!existsSync(path.join(root, "index.html"))) throw new Error(`no built site at ${root}: run npm run build`);
  const require = createRequire(import.meta.url);
  const playwright = require(process.env.PLAYWRIGHT_PATH ?? "playwright");
  if (shots) mkdirSync(shots, { recursive: true });
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const faults = [];
  try {
    for (const engine of ["webkit", "chromium"]) {
      const browser = await playwright[engine].launch();
      try {
        const scratch = await browser.newPage();
        for (const [width, height] of WIDTHS) {
          for (const state of STATES) {
            const context = await browser.newContext({ viewport: { width, height }, reducedMotion: state === "reduced" ? "reduce" : "no-preference" });
            const page = await context.newPage();
            await page.route("**/*", (r) => (r.request().url().startsWith(origin) ? r.continue() : r.abort()));
            if (state === "refused") {
              await page.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException("refused", "NotAllowedError")); });
            }
            await page.goto(`${origin}/`);
            const video = page.locator("video");
            const box = () => video.evaluate((v) => [v.offsetWidth, v.offsetHeight, document.documentElement.scrollHeight].join("x"));
            const before = await box();
            if (prove) await page.addStyleTag({ content: "video{padding:38% 38%!important}" });
            const check = async (when) => {
              await video.scrollIntoViewIfNeeded();
              if (state === "playing") await page.waitForFunction(() => document.querySelector("video").currentTime > 0.5, null, { timeout: 15000 });
              await page.waitForTimeout(800);
              const png = await video.locator("..").screenshot();
              const share = await filled(scratch, png);
              const id = `${engine} ${width}x${height} ${state} ${when}`;
              if (shots) await video.locator("..").screenshot({ path: path.join(shots, `${id.replace(/ /g, "-")}.png`) });
              if (share < MIN_FILL) faults.push(`${id}: the picture fills ${Math.round(share * 100)}% of its frame`);
              const src = await video.evaluate((v) => v.currentSrc);
              if (engine === "webkit" && state === "playing" && !src.endsWith(".mp4")) faults.push(`${id}: WebKit is playing ${path.basename(src)}, not the MP4`);
            };
            await check("first");
            await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
            await page.waitForTimeout(500);
            await check("scrolled-back");
            if (!prove && (await box()) !== before) faults.push(`${engine} ${width} ${state}: the page moved while the video loaded (${before} to ${await box()})`);
            await context.close();
          }
        }
      } finally {
        await browser.close();
      }
    }
  } finally {
    server.close();
  }
  for (const f of faults) console.error(`FAIL ${f}`);
  console.log(`check-video-fill: ${faults.length} fault(s)`);
  process.exit(faults.length ? 1 : 0);
}

main().catch((e) => { console.error(`check-video-fill: could not check: ${e.message}`); process.exit(2); });
