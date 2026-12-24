import React, { useEffect, useRef } from 'react';

const RAMP = ' .,:;i1tfLCG08@';
const ROW_HEIGHT = 11;

export default function FlowField() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pre = preRef.current;
    if (!wrap || !pre) return;

    const mouse = { x: 0.5, y: 0.5, active: false };
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let onScreen = true;
    const start = performance.now();

    const draw = (t: number) => {
      const mx = mouse.active ? mouse.x : 0.5;
      const my = mouse.active ? mouse.y : 0.5;

      let out = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const u = x / cols;
          const v = y / rows;
          const dx = u - mx;
          const dy = v - my;
          const d = Math.sqrt(dx * dx + dy * dy);

          const a =
            Math.sin(u * 6 + t * 0.4) +
            Math.cos(v * 5 - t * 0.3) +
            Math.sin(u * 3 + v * 4 + t * 0.6) * 0.7 +
            Math.cos(d * 14 - t * 1.4) * (mouse.active ? 1.2 : 0.6);

          let n = (a + 3) / 6;
          if (mouse.active) n += Math.max(0, 0.32 - d) * 3.2;
          n = Math.max(0, Math.min(1, n));

          out += RAMP[Math.floor(n * (RAMP.length - 1))];
        }
        out += '\n';
      }
      pre.textContent = out;
    };

    const tick = () => {
      draw((performance.now() - start) / 1000);
      raf = requestAnimationFrame(tick);
    };

    // Animate only while the field is visible: not when scrolled away, not in
    // a background tab, and not at all for visitors who prefer reduced motion
    // (they get one still frame).
    const sync = () => {
      const shouldRun = !still && onScreen && !document.hidden;
      if (shouldRun && !raf) raf = requestAnimationFrame(tick);
      if (!shouldRun && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const probe = document.createElement('span');
      probe.style.cssText =
        "position:absolute;visibility:hidden;font:11px 'JetBrains Mono',monospace;line-height:1;white-space:pre";
      probe.textContent = 'M'.repeat(50);
      pre.appendChild(probe);
      const cw = probe.getBoundingClientRect().width / 50 || 6.6;
      pre.removeChild(probe);

      cols = Math.max(20, Math.floor((r.width - 24) / cw));
      rows = Math.max(10, Math.floor((r.height - 40) / ROW_HEIGHT));
      if (still) draw(0);
    };

    const onMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = (e.clientY - r.top) / r.height;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(wrap);
    document.addEventListener('visibilitychange', sync);
    wrap.addEventListener('mousemove', onMove);
    wrap.addEventListener('mouseleave', onLeave);
    sync();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="ascii" ref={wrapRef}>
      <pre ref={preRef}></pre>
    </div>
  );
}
