import React from 'react';

const ITEMS = [
  'now — ai/ml hpc cluster engineer @ nvidia',
  'operating — slurm gpu superclusters',
  'tuning — fairshare, capacity & gpu fault detection',
  'researching — real-time control & robotics',
  'studying — mathematics & financial engineering',
  'building — systematic trading systems',
  'writing — rust, for the systems side',
  'growing — vegetables & oyster mushrooms',
  'listening — snarky puppy, on repeat',
];

export default function Marquee() {
  const track = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {track.map((t, i) => (
          // The list is doubled for the seamless loop; hide the copy from screen readers.
          <span key={i} aria-hidden={i >= ITEMS.length ? true : undefined}>
            <span className="bullet">◆</span>
            &nbsp;&nbsp;{t}
          </span>
        ))}
      </div>
    </div>
  );
}
