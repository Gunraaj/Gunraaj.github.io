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
  let tile = 6, dpr = 1;
  let raf = 0, last = 0, clock = 0, visible = true, started = false;
  let px = -1e4, py = -1e4;
  const PAD = 60; // room above and below for overshoot

  const rgb = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);

  // The name is painted once, sharply, off screen. Each moving tile is a slice of that image,
  // so a settled name is pixel-identical to real type.
  const art = document.createElement("canvas");
  const a2d = art.getContext("2d", { willReadFrequently: true })!;
  let layout: { text: string; font: string; spacing: string; left: number; width: number; base: number }[] = [];

  function paint() {
    const css = (c: number[]) => `rgb(${c})`;
    a2d.setTransform(1, 0, 0, 1, 0, 0);
    a2d.clearRect(0, 0, art.width, art.height);
    a2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout.forEach((l, w) => {
      a2d.font = l.font;
      (a2d as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = l.spacing;
      if (w === 0) a2d.fillStyle = css(rgb("--color-heading"));
      else {
        const g = a2d.createLinearGradient(l.left, 0, l.left + l.width, 0);
        g.addColorStop(0, css(rgb("--color-primary")));
        g.addColorStop(1, css(rgb("--color-accent")));
        a2d.fillStyle = g;
      }
      a2d.fillText(l.text, l.left, l.base);
    });
  }

  function build(scatter: boolean) {
    const box = root!.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.ceil(box.width), H = Math.ceil(box.height) + PAD * 2;
    canvas!.width = art.width = Math.round(W * dpr);
    canvas!.height = art.height = Math.round(H * dpr);
    canvas!.style.width = `${canvas!.width / dpr}px`;
    canvas!.style.height = `${canvas!.height / dpr}px`;
    canvas!.style.top = `-${PAD}px`;

    layout = words.map((word) => {
      const r = word.getBoundingClientRect();
      const cs = getComputedStyle(word);
      const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      a2d.font = font;
      const m = a2d.measureText(word.textContent!);
      return {
        text: word.textContent!, font, spacing: cs.letterSpacing,
        left: r.left - box.left, width: r.width || 1,
        base: r.top - box.top + PAD + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2,
      };
    });
    paint();

    const cw = art.width, ch = art.height;
    tile = Math.max(4, Math.round((W < 500 ? 4 : 5) * dpr));
    const data = a2d.getImageData(0, 0, cw, ch).data;
    const pts: number[] = [];
    for (let j = 0; j < ch; j += tile)
      for (let i = 0; i < cw; i += tile) {
        let ink = false;
        for (let v = j; v < Math.min(j + tile, ch) && !ink; v++)
          for (let u = i; u < Math.min(i + tile, cw); u++)
            if (data[(v * cw + u) * 4 + 3] > 8) { ink = true; break; }
        if (ink) pts.push(i, j);
      }

    n = pts.length / 2;
    x = new Float32Array(n); y = new Float32Array(n);
    vx = new Float32Array(n); vy = new Float32Array(n);
    tx = new Float32Array(n); ty = new Float32Array(n);
    wait = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      tx[i] = pts[i * 2];
      ty[i] = pts[i * 2 + 1];
      x[i] = tx[i];
      if (scatter) {
        // a noisy sine across the box, released left to right like a scope sweep
        y[i] = ch / 2 + Math.sin((tx[i] / dpr) * 0.028) * ch * 0.22 + (Math.random() - 0.5) * 26 * dpr;
        wait[i] = (tx[i] / cw) * 0.9 + Math.random() * 0.08;
      } else {
        y[i] = ty[i];
      }
    }
    clock = 0;
  }

  function draw() {
    ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
    for (let i = 0; i < n; i++)
      ctx!.drawImage(art, tx[i], ty[i], tile, tile, Math.round(x[i]), Math.round(y[i]), tile, tile);
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000 || 0.016, 0.033);
    last = now;
    clock += dt;
    const R = Math.max(70 * dpr, canvas!.width * 0.09);
    let err = 0, moving = false;
    for (let i = 0; i < n; i++) {
      const ex = tx[i] - x[i], ey = ty[i] - y[i];
      err += Math.abs(ex) + Math.abs(ey);
      if (clock < wait[i]) { moving = true; continue; }
      let ax = K * ex - C * vx[i], ay = K * ey - C * vy[i];
      const dx = x[i] - px, dy = y[i] - py, d2 = dx * dx + dy * dy;
      if (d2 < R * R) {
        const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 9000 * dpr;
        ax += (dx / d) * f;
        ay += (dy / d) * f;
      }
      vx[i] += ax * dt; vy[i] += ay * dt;
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > 2 || (d2 >= R * R && Math.abs(ex) + Math.abs(ey) > 0.6)) moving = true;
      else if (d2 >= R * R) { x[i] = tx[i]; y[i] = ty[i]; vx[i] = vy[i] = 0; }
    }
    draw();
    if (readout) readout.textContent = (err / Math.max(n, 1) / dpr).toFixed(1);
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
    px = (e.clientX - r.left) * dpr;
    py = (e.clientY - r.top) * dpr;
    wake();
  };
  const leave = () => { px = py = -1e4; wake(); };

  function start() {
    if (started) return;
    started = true;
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
  const theme = new MutationObserver(() => { if (started) { paint(); draw(); } });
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
