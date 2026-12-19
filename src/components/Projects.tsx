import React, { useState } from 'react';

interface ProjectData {
  title: string;
  desc: string;
  stack: string[];
  year: string;
  repo?: string;
  where?: string;
}

const GH = 'https://github.com/noface-0';

const PROJECTS: ProjectData[] = [
  {
    title: 'Simple Neural Architecture Search',
    desc: 'Framework for automated neural network design — ENAS and a hybrid PNAS+ENAS search over a modular space of eight network families, with a Streamlit interface for visualizing results.',
    stack: ['Python', 'TensorFlow', 'PyTorch', 'Streamlit'],
    year: '2024',
    repo: GH + '/S-NAS',
  },
  {
    title: 'Deep RL Stock Trading',
    desc: 'Ensemble trading system combining genetic algorithm portfolio selection, an FNN price predictor, and SAC/PPO agents, trained on a multi-year 10,120-ticker dataset — in paper-trading backtests PPO returned +52% and SAC +89%.',
    stack: ['Python', 'PyTorch', 'QuantConnect', 'Pandas'],
    year: '2024',
    repo: '/AAI590Capstone.pdf',
    where: 'the capstone paper',
  },
  {
    title: 'Temporal Hierarchical Clustering',
    desc: 'Financial-instrument relationship analysis over time — clusters tickers by behavior and tracks how groupings evolve through market regimes.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    year: '2023',
    repo: GH + '/temporal-hierarchical-clustering',
  },
  {
    title: 'Geoestimation',
    desc: 'Satellite-imagery building-footprint extraction — an EfficientNetB7 UNet reaching 89% IoU, with per-building area and perimeter in real-world units.',
    stack: ['Python', 'TensorFlow', 'EfficientNet', 'UNet'],
    year: '2022',
    repo: GH + '/geoestimation',
  },
  {
    title: 'Private AWS Research Cluster',
    desc: 'An AWS Batch ML research cluster designed for scale-to-zero GPU compute — pay for accelerators only while a job is running.',
    stack: ['AWS Batch', 'Python', 'IaC'],
    year: '',
    repo: GH,
  },
  {
    title: 'Rust Chat + Pub/Sub Broker',
    desc: 'A chat application built on a custom publish/subscribe broker, plus a terminal chatbot — systems programming in Rust from the socket up.',
    stack: ['Rust', 'Networking', 'TUI'],
    year: '',
    repo: GH,
  },
  {
    title: 'Hardened Ubuntu Boot Chain',
    desc: 'A locked-down Linux workstation: Secure Boot with self-enrolled MOK, signed unified kernel images, and TPM2-sealed LUKS disk encryption.',
    stack: ['Linux', 'Secure Boot', 'TPM2', 'LUKS'],
    year: '',
  },
  {
    title: 'javonkitson.com',
    desc: "The site you're currently looking at.",
    stack: ['TypeScript', 'React', 'Next.js', 'CSS'],
    year: '2026',
    repo: GH + '/javonkitson.com',
  },
];

const COUNT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

interface ProjectProps {
  p: ProjectData;
  n: string;
  open: boolean;
  onToggle: () => void;
}

function Project({ p, n, open, onToggle }: ProjectProps) {
  return (
    <>
      <div className="project" onClick={onToggle}>
        <span className="glyph"></span>
        <span className="idx">{n}</span>
        <div className="title-cell">
          <h3 className="title">{p.title}</h3>
          <span className="desc">{p.desc}</span>
        </div>
        <div className="stack">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <span className="year">{p.year || '—'}</span>
        <span className="arrow">{open ? '—' : '→'}</span>
      </div>
      <div className={'project-detail ' + (open ? 'open' : '')}>
        <span></span>
        <div className="body">
          <div className="dim">
            <span className="muted">›</span> readme:{' '}
            {p.repo ? (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="readme-link">
                a more thorough writeup lives on {p.where || 'github'}
              </a>
            ) : (
              'writeup coming soon'
            )}
            . <br/>
            <span className="muted"> tap any other row to switch/collapse.</span>
          </div>
        </div>
        <span className="mobile-spacer"></span>
        <div className="body">
          <div
            className="muted"
            style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 6 }}
          >
            year
          </div>
          <div style={{ marginBottom: 14 }}>{p.year || '—'}</div>
          <div
            className="muted"
            style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 6 }}
          >
            stack
          </div>
          <div>{p.stack.join(' · ')}</div>
        </div>
      </div>
    </>
  );
}

export default function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="section" id="projects" data-screen-label="03 Projects">
      <div className="shell">
        <header className="section-head">
          <div className="section-num">
            <strong>§ 03</strong> selected work
          </div>
          <h2 className="section-title">
            Things I&apos;ve built — <span className="dim">{COUNT_WORDS[PROJECTS.length] || PROJECTS.length} recent.</span>
          </h2>
        </header>

        <div className="projects-head">
          <span>№</span>
          <span>title / description</span>
          <span>stack</span>
          <span>year</span>
          <span style={{ textAlign: 'right' }}>open</span>
        </div>

        {PROJECTS.map((p, i) => (
          <Project key={p.title} p={p} n={String(i + 1).padStart(2, '0')} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
        ))}
      </div>
    </section>
  );
}
