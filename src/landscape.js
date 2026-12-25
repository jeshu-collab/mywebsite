import { $, root, reduced } from "./dom.js";
export function initLandscapes() {
  const motion = $("#motion");
  let paused = false;
  motion.onclick = () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", paused);
    refreshArtwork();
  };
  const canAnimate = () => !paused && !reduced.matches;
  const landscapes = [
    landscape($(".banner canvas"), false, canAnimate),
    landscape($(".end canvas"), true, canAnimate),
  ];
  function refreshArtwork() {
    landscapes.forEach((refresh) => refresh());
  }
  return refreshArtwork;
}
// Project a mesh in depth order. Each strip masks the hidden edges behind it.
function landscape(canvas, footer, canAnimate) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  let w,
    h,
    visible = false,
    frame = 0,
    last = 0,
    phase = 0,
    x = 0,
    target = 0;
  const tau = Math.PI * 2;
  function draw() {
    const light = root.dataset.theme === "light",
      sky = light ? "#edf6f8" : "#071015";
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    const grid = light ? "#16465b20" : "#54869e26";
    ctx.fillStyle = grid;
    for (let i = 0; i < w; i += 32) ctx.fillRect(i, 0, 1, h);
    for (let j = 0; j < h; j += 32) ctx.fillRect(0, j, w, 1);
    if (!footer) {
      for (let i = 1; i < 105; i++) {
        const u = (i * 137.51) % w,
          v = (i * i * 17.31) % (h * 0.57);
        ctx.fillStyle = light ? "#28576788" : "#a8eafb99";
        ctx.fillRect(u, v, 1.3, 1.3);
        if (i % 14 === 0) {
          ctx.fillRect(u - 3, v, 7, 1);
          ctx.fillRect(u, v - 3, 1, 7);
        }
      }
      const sx = w * 0.605 + x * 9,
        sy = h * 0.43 + Math.sin(phase * 0.8) * 4,
        r = Math.min(w * 0.122, h * 0.29);
      const glow = ctx.createRadialGradient(sx, sy, r * 0.6, sx, sy, r * 2.4);
      glow.addColorStop(0, "#ff7a223b");
      glow.addColorStop(1, "#ff741300");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, tau);
      ctx.clip();
      const sunset = ctx.createLinearGradient(0, sy - r, 0, sy + r);
      sunset.addColorStop(0, "#ffb14c");
      sunset.addColorStop(1, "#fa4814");
      ctx.fillStyle = sunset;
      for (let i = 0; i < 18; i++)
        ctx.fillRect(sx - r, sy - r + (i * r) / 9, 2 * r, (r / 9) * (1.04 - i * 0.044));
      ctx.restore();
    }
    const cols = Math.ceil(w / 9),
      rows = footer ? 22 : 35;
    const peak = (t) => Math.exp(-t * t);
    let prev;
    for (let k = 0; k <= rows; k++) {
      const z = k / rows,
        row = [];
      for (let i = -1; i <= cols + 1; i++) {
        const u = (i / cols - 0.5) * (1 + 0.65 * z) + 0.5;
        const a = u + x * 0.045 * (z - 0.4) + Math.sin(phase * 0.65 + z * 5) * 0.009,
          b = z + (footer ? 0.24 : 0);
        const ridge =
          0.43 * peak((a - 0.225 + b * 0.22) / 0.145) * peak((b - 0.23) / 0.32) +
          0.39 * peak((a - 0.865 - b * 0.15) / 0.156) * peak((b - 0.28) / 0.36) +
          0.23 * peak((a - 0.43 + b * 0.28) / 0.108) * peak((b - 0.49) / 0.29) +
          0.21 * peak((a - 0.69 - b * 0.22) / 0.13) * peak((b - 0.62) / 0.23);
        const ripple =
          0.54 * Math.sin(24 * a + 7 * b) +
          0.25 * Math.cos(47 * a - 13 * b) +
          0.15 * Math.sin(86 * a + 19 * b) +
          0.08 * Math.sin(160 * a - 30 * b);
        const y =
          0.6 +
          0.51 * z * z -
          ridge * (1 + 0.29 * ripple) +
          0.065 * ripple +
          0.036 * Math.cos(14 * a + 12 * b) +
          0.021 * Math.sin(phase * 1.4 + 9 * a + 7 * b);
        row.push([u * w, h * y]);
      }
      ctx.beginPath();
      ctx.moveTo(0, h);
      row.forEach((pt) => ctx.lineTo(...pt));
      ctx.lineTo(w, h);
      ctx.fillStyle = light ? "#e4f2f5" : "#07151d";
      ctx.fill();
      ctx.beginPath();
      row.forEach((pt) => ctx.lineTo(...pt));
      if (prev)
        row.forEach(([px, py], j) => {
          if (py > prev[j][1]) {
            ctx.moveTo(px, py);
            ctx.lineTo(...prev[j]);
          }
        });
      ctx.strokeStyle = light ? `rgba(0,102,133,${0.8 - 0.45 * z})` : `rgba(48,210,242,${0.91 - 0.59 * z})`;
      ctx.lineWidth = k % 5 === 0 ? 1 : 0.63;
      ctx.stroke();
      // A signal travels from the distant ridges to the foreground.
      const signal = peak((z - (((phase / 5) % 1.4) - 0.2)) / 0.045);
      if (signal > 0.015) {
        ctx.beginPath();
        row.forEach((pt) => ctx.lineTo(...pt));
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = light ? `rgba(0,100,120,${signal})` : `rgba(154,247,255,${signal})`;
        ctx.stroke();
      }
      prev = row;
    }
  }
  function run(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    const moving = canAnimate();
    const elapsed = Math.min(now - last, 80);
    if (moving && elapsed < 1000 / 25) {
      refresh();
      return;
    }
    last = now;
    if (moving) phase += elapsed / 1000;
    x += 0.18 * (target - x);
    draw();
    if (moving || Math.abs(target - x) > 0.005) refresh();
  }
  function refresh() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    refresh();
  }).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    refresh();
  }).observe(canvas);
  canvas.onpointermove = (e) => {
    if (canAnimate()) {
      target = (e.offsetX / w) * 2 - 1;
      refresh();
    }
  };
  canvas.onpointerleave = () => {
    target = 0;
    refresh();
  };
  reduced.addEventListener("change", () => {
    target = x = phase = 0;
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  return refresh;
}
