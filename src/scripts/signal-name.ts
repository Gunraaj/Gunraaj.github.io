/* The hero name as a controlled system. Dots start as a noisy signal and each one is a
   second-order loop (a = k·error − c·velocity, zeta ≈ 0.5) that settles onto a letter.
   The cursor is the disturbance. The loop sleeps once everything has settled. */

const K = 70; // stiffness
const C = 8.4; // damping: zeta = C / (2·√K) ≈ 0.5, so there is a visible overshoot

export function initSignalName(): (() => void) | undefined {
  const root = document.querySelector<HTMLElement>("[data-signal]");
  const canvas = root?.querySelector<HTMLCanvasElement>("canvas");
  const words = root ? [...root.querySelectorAll<HTMLElement>("[data-signal-word]")] : [];
  const readout = document.querySelector<HTMLElement>("[data-signal-error]");
  const ctx = canvas?.getContext("2d");
  if (!root || !canvas || !ctx || !words.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let n = 0;
  let x = new Float32Array(0), y = x, vx = x, vy = x, tx = x, ty = x, wait = x;
  let group = new Uint8Array(0);
  let colors: string[] = [];
  let dot = 3, raf = 0, last = 0, clock = 0, visible = true, started = false;
  let px = -1e4, py = -1e4;
  const PAD = 60; // room above and below for overshoot

  const rgb = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);

  function palette() {
    const h = rgb("--color-heading"), a = rgb("--color-primary"), b = rgb("--color-accent");
    colors = [`rgb(${h})`];
    for (let i = 0; i < 8; i++) colors.push(`rgb(${a.map((v, k) => Math.round(v + ((b[k] - v) * i) / 7))})`);
  }

  function build(scatter: boolean) {
    const box = root!.getBoundingClientRect();
    const W = Math.ceil(box.width), H = Math.ceil(box.height) + PAD * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = W * dpr;
    canvas!.height = H * dpr;
    canvas!.style.width = `${W}px`;
    canvas!.style.height = `${H}px`;
    canvas!.style.top = `-${PAD}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const o = off.getContext("2d", { willReadFrequently: true })!;
    const step = W < 500 ? 3 : 4;
    dot = step * 0.86;
    const pts: number[] = [];
    const spans: [number, number][] = [];
    words.forEach((word, w) => {
      const r = word.getBoundingClientRect();
      spans[w] = [r.left - box.left, r.width || 1];
      const cs = getComputedStyle(word);
      o.clearRect(0, 0, W, H);
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      o.textBaseline = "alphabetic";
      const m = o.measureText(word.textContent!);
      // centre the glyphs inside the real element's line box
      const base = r.top - box.top + PAD + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      o.fillText(word.textContent!, r.left - box.left, base);
      const data = o.getImageData(0, 0, W, H).data;
      for (let j = 0; j < H; j += step)
        for (let i = 0; i < W; i += step)
          if (data[(j * W + i) * 4 + 3] > 128) pts.push(i, j, w);
    });

    n = pts.length / 3;
    x = new Float32Array(n); y = new Float32Array(n);
    vx = new Float32Array(n); vy = new Float32Array(n);
    tx = new Float32Array(n); ty = new Float32Array(n);
    wait = new Float32Array(n);
    group = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      tx[i] = pts[i * 3];
      ty[i] = pts[i * 3 + 1];
      const w = pts[i * 3 + 2];
      group[i] = w === 0 ? 0 : 1 + Math.max(0, Math.min(7, Math.floor(((tx[i] - spans[w][0]) / spans[w][1]) * 8)));
      x[i] = tx[i];
      if (scatter) {
        // a noisy sine across the box, released left to right like a scope sweep
        y[i] = H / 2 + Math.sin(tx[i] * 0.028) * H * 0.22 + (Math.random() - 0.5) * 26;
        wait[i] = (tx[i] / W) * 0.9 + Math.random() * 0.08;
      } else {
        y[i] = ty[i];
      }
    }
    order = [...Array(n).keys()].sort((a, b) => group[a] - group[b]);
    clock = 0;
  }
  let order: number[] = [];

  function draw() {
    ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
    let current = -1;
    for (const i of order) {
      if (group[i] !== current) {
        current = group[i];
        ctx!.fillStyle = colors[current];
      }
      ctx!.fillRect(x[i], y[i], dot, dot);
    }
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000 || 0.016, 0.033);
    last = now;
    clock += dt;
    const R = Math.max(70, canvas!.clientWidth * 0.09);
    let err = 0, moving = false;
    for (let i = 0; i < n; i++) {
      const ex = tx[i] - x[i], ey = ty[i] - y[i];
      err += Math.abs(ex) + Math.abs(ey);
      if (clock < wait[i]) { moving = true; continue; }
      let ax = K * ex - C * vx[i], ay = K * ey - C * vy[i];
      const dx = x[i] - px, dy = y[i] - py, d2 = dx * dx + dy * dy;
      if (d2 < R * R) {
        const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 9000;
        ax += (dx / d) * f;
        ay += (dy / d) * f;
      }
      vx[i] += ax * dt; vy[i] += ay * dt;
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > 1.5) moving = true;
    }
    draw();
    if (readout) readout.textContent = (err / Math.max(n, 1)).toFixed(1);
    if (moving && visible) raf = requestAnimationFrame(frame);
  }
  const wake = () => {
    if (!raf && visible && started) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const move = (e: PointerEvent) => {
    const r = canvas!.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
    wake();
  };
  const leave = () => { px = py = -1e4; wake(); };

  function start() {
    if (started) return;
    started = true;
    palette();
    build(true);
    root!.classList.add("is-live");
    wake();
  }

  root.addEventListener("pointermove", move);
  root.addEventListener("pointerdown", move);
  root.addEventListener("pointerleave", leave);
  root.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") leave(); });

  const shape = () => `${root.clientWidth}x${root.clientHeight}`;
  let size = shape();
  const ro = new ResizeObserver(() => {
    if (!started || shape() === size) return;
    size = shape();
    build(false);
    draw();
  });
  ro.observe(root);
  const theme = new MutationObserver(() => { palette(); if (started) draw(); });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); });
  io.observe(root);

  // Wait for the display font and for the loader to leave, then release the signal.
  const ready = document.fonts.load("400 100px 'Instrument Serif'").then(() => document.fonts.ready);
  let loaderWatch: MutationObserver | undefined;
  ready.then(() => {
    const loader = document.getElementById("preloader");
    if (!loader) return start();
    loaderWatch = new MutationObserver(() => {
      if (!loader.isConnected || loader.style.opacity === "0") {
        loaderWatch!.disconnect();
        start();
      }
    });
    loaderWatch.observe(loader, { attributes: true, attributeFilter: ["style"] });
    loaderWatch.observe(document.body, { childList: true, subtree: true });
  });

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect(); theme.disconnect(); loaderWatch?.disconnect();
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerdown", move);
    root.removeEventListener("pointerleave", leave);
  };
}
