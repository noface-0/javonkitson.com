import React, { useEffect, useRef } from 'react';

// The grid trails the scroll at GRID_SPEED of the text's speed, so the page
// content slides over the top of it. The pattern repeats every CELL px, so
// wrapping the offset keeps it endless without the layer ever running out.
const GRID_SPEED = 0.3;
const CELL = 96; // matches background-size on .grid-bg

export default function ParallaxGrid() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const place = () => {
      raf = 0;
      grid.style.transform = `translate3d(0, ${-((window.scrollY * GRID_SPEED) % CELL)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };

    place();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="grid-bg" ref={ref} aria-hidden="true" />;
}
