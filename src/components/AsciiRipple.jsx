import { useEffect, useRef } from 'react';


const GLYPHS = '·.,:;-~=+*%#@';

function alphaSteps(hex, steps = 10) {
  const n = parseInt(hex.slice(1), 16);
  const rgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  return Array.from({ length: steps + 1 }, (_, i) => `rgba(${rgb},${(i / steps).toFixed(2)})`);
}

export default function AsciiRipple({
  text,
  fontSize = 14,
  lineHeight = 1.4,
  fontFamily = '"DM Mono", ui-monospace, Menlo, Consolas, monospace',
  textColor = '#889063',
  crestColor = '#998063',
  troughColor = '#889063',
  backgroundColor = '#10221b',
  textOpacity = 0.17,
  sensitivity = 2.4,
  rain = true,
  binary = false,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas');
    const baseCtx = base.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const font = `400 ${fontSize}px ${fontFamily}`;
    const crest = alphaSteps(crestColor);
    const trough = alphaSteps(troughColor);
    const resting = alphaSteps(textColor, 100)[Math.round(textOpacity * 100)];
    const passage = `${text.trim().replace(/\s+/g, ' ')} `;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cellW = 0;
    let cellH = 0;
    let simW = 0; 
    let simH = 0;
    let now = new Float32Array(0);
    let before = new Float32Array(0);
    let chars = [];

    let frame = 0;
    let visible = true;
    let awake = true;
    let lastTime = 0;
    let backlog = 0;
    let nextRain = 600;
    let lastPointerTime = -Infinity;
    let lastPoint = null;

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      for (const c of [canvas, base]) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      baseCtx.font = font;
      cellW = baseCtx.measureText('M').width;
      cellH = fontSize * lineHeight;
      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / cellH);
      simW = cols;
      simH = rows * 2;
      now = new Float32Array(simW * simH);
      before = new Float32Array(simW * simH);

      chars = new Array(cols * rows);
      for (let i = 0; i < chars.length; i++) chars[i] = passage[i % passage.length];

      baseCtx.fillStyle = backgroundColor;
      baseCtx.fillRect(0, 0, width, height);
      baseCtx.fillStyle = resting;
      baseCtx.textBaseline = 'middle';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          baseCtx.fillText(chars[r * cols + c], c * cellW, r * cellH + cellH / 2);
        }
      }
      awake = true;
      draw(lastTime);
    };

    
    
    const drop = (x, y, strength, radius, depth) => {
      const cx = x / cellW;
      const cy = y / (cellH / 2);
      const r = Math.max(1.5, radius / cellW);
      for (let j = Math.max(1, Math.floor(cy - r)); j <= Math.min(simH - 2, Math.ceil(cy + r)); j++) {
        for (let i = Math.max(1, Math.floor(cx - r)); i <= Math.min(simW - 2, Math.ceil(cx + r)); i++) {
          const d = Math.hypot(i - cx, j - cy);
          if (d >= r) continue;
          const k = j * simW + i;
          const pushed = now[k] - strength * (0.5 + 0.5 * Math.cos((Math.PI * d) / r));
          now[k] = Math.min(now[k], Math.max(pushed, -depth));
        }
      }
      awake = true;
    };

    // One tick of the wave equation: each cell is pulled toward the average of its neighbours.
    const step = () => {
      let energy = 0;
      for (let j = 1; j < simH - 1; j++) {
        for (let i = 1; i < simW - 1; i++) {
          const k = j * simW + i;
          const neighbours = now[k - 1] + now[k + 1] + now[k - simW] + now[k + simW];
          const next = now[k] + (now[k] - before[k]) * 0.975 + 0.28 * (neighbours - 4 * now[k]);
          before[k] = next;
          energy += Math.abs(next);
        }
      }
      [now, before] = [before, now];
      if (energy / (simW * simH) < 0.0008) {
        now.fill(0);
        before.fill(0);
        awake = false;
      }
    };

    function draw(time) {
      ctx.drawImage(base, 0, 0, width, height);
      ctx.font = font;
      ctx.textBaseline = 'middle';
      const shuffle = Math.floor(time / 90);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const k = r * 2 * simW + c;
          const level = (now[k] + now[k + simW]) / 2;
          const strength = Math.min(1, Math.abs(level) * sensitivity);
          if (strength < 0.07) continue;

          let ch;
          if (strength < 0.24) {
            // Gentle water bends the words: borrow a letter from a neighbour.
            const slope = (now[k + 1] || 0) - (now[k - 1] || 0);
            const shift = Math.max(-3, Math.min(3, Math.round(slope * 14)));
            ch = chars[r * cols + Math.max(0, Math.min(cols - 1, c + shift))];
          } else if (binary) {
            // Strong water turns the letter into its binary code: show one of its 8 bits,
            // cycling through them over time so the cell flickers between 0 and 1.
            const code = chars[r * cols + c].charCodeAt(0);
            const bit = (c + r + shuffle) % 8;
            ch = (code >> bit) & 1 ? '1' : '0';
          } else {
            // Strong water turns into heavier glyphs that flicker a little.
            const jitter = ((k * 31 + shuffle * 17) % 3) - 1;
            const g = Math.round(strength * (GLYPHS.length - 1)) + jitter;
            ch = GLYPHS[Math.max(0, Math.min(GLYPHS.length - 1, g))];
          }

          const x = c * cellW;
          const y = r * cellH;
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(x, y, cellW + 0.5, cellH);
          const alpha = Math.min(10, Math.round((textOpacity + (1 - textOpacity) * strength) * 10));
          ctx.fillStyle = (level < 0 ? trough : crest)[alpha];
          ctx.fillText(ch, x, y + cellH / 2);
        }
      }
    }

    const tick = time => {
      frame = requestAnimationFrame(tick);
      const elapsed = Math.min(50, time - lastTime);
      lastTime = time;
      if (!visible) return;

      if (rain && time > nextRain) {
        if (time - lastPointerTime > 2500) {
          drop(Math.random() * width, Math.random() * height * 0.8, 0.9, 30, 0.6);
        }
        nextRain = time + 1500 + Math.random() * 2500;
      }
      if (!awake) return;

      // Run the water at a steady 60 steps a second whatever the screen's refresh rate.
      backlog += elapsed;
      let steps = 0;
      while (backlog >= 16.6 && steps < 3) {
        step();
        backlog -= 16.6;
        steps++;
      }
      if (steps) draw(time);
    };

    const toLocal = event => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      return x >= 0 && y >= 0 && x <= rect.width && y <= rect.height ? { x, y } : null;
    };

    const onMove = event => {
      const point = toLocal(event);
      if (!point) {
        lastPoint = null;
        return;
      }
      lastPointerTime = lastTime;
      // Fill in the gaps so a fast swipe leaves a continuous trail.
      const from = lastPoint || point;
      const gaps = Math.min(4, Math.floor(Math.hypot(point.x - from.x, point.y - from.y) / 14));
      for (let i = 0; i <= gaps; i++) {
        const t = gaps ? i / gaps : 1;
        drop(from.x + (point.x - from.x) * t, from.y + (point.y - from.y) * t, 0.12, 16, 0.3);
      }
      lastPoint = point;
    };

    const onDown = event => {
      const point = toLocal(event);
      if (!point) return;
      lastPointerTime = lastTime;
      drop(point.x, point.y, 1.3, 34, 0.8);
    };

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(canvas);
    layout();
    document.fonts?.ready.then(layout); // measure again once the real font has loaded

    let viewObserver;
    if (!reduceMotion) {
      viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      viewObserver.observe(canvas);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver?.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [
    text,
    fontSize,
    lineHeight,
    fontFamily,
    textColor,
    crestColor,
    troughColor,
    backgroundColor,
    textOpacity,
    sensitivity,
    rain,
    binary,
  ]);

  return <canvas ref={canvasRef} className="ascii-ripple" aria-hidden="true" />;
}
