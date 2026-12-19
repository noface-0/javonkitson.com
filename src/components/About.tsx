import React from 'react';

export default function About() {
  return (
    <section className="section" id="about" data-screen-label="02 About">
      <div className="shell">
        <header className="section-head">
          <div className="section-num">
            <strong>§ 01</strong> about
          </div>
          <h2 className="section-title">
            An engineer building at the intersection of <span className="serif">ML infrastructure</span> and research.
          </h2>
        </header>

        <div className="about">
          <div className="muted" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            ./about.md
          </div>

          <div>
            <p>
              Hi, I&apos;m <span className="serif">Javon</span>. I&apos;m an AI/ML infrastructure engineer at{' '}
              <span className="serif">NVIDIA</span>, relocating from the Washington DC metro to the Seattle area. I
              studied Computer Science with a Biomedical Physics minor at Loyola University Maryland (2020) and earned
              my Master&apos;s in Applied Artificial Intelligence from the University of San Diego (2024).
            </p>
            <p>
              My work sits at the intersection of machine learning and high-performance infrastructure. At{' '}
              <span className="serif">BlueHalo</span> and <span className="serif">AeroVironment</span> I was the lead
              administrator of a GPU cluster for 100+ researchers: tuning SLURM schedulers, scaling distributed
              training, and building the systems that make large-scale ML experimentation possible. Since May 2026
              I&apos;ve been doing that at a much larger scale on NVIDIA&apos;s Massive AI Research Supercluster (MARS)
              team, where my days are Slurm scheduling, capacity and fairshare management, and GPU fault detection.
            </p>
            <p>
              On the research side, my focus has moved from generative models toward real-time control and robotics:
              reinforcement learning, sampling-based control, and what it costs to serve a policy under tight latency
              budgets. That has pulled me toward high-throughput streaming inference: getting data off sensors and
              instruments and onto GPUs fast enough to act on it. I also build systematic trading systems on my own
              time.
            </p>
            <p>
              Outside of work, I research value investing strategies, grow vegetables and oyster mushrooms,
              and I&apos;m a huge fan of <span className="serif">Snarky Puppy</span>.
            </p>
          </div>

          <aside className="about-side">
            <h4>elsewhere</h4>
            <ul>
              <li>
                <span className="k">site</span>
                <span>javonkitson.com</span>
              </li>
              <li>
                <span className="k">github</span>
                <span>
                  <a href="https://github.com/noface-0" target="_blank" rel="noreferrer">
                    noface-0
                  </a>
                </span>
              </li>
              <li>
                <span className="k">linkedin</span>
                <span>
                  <a href="https://www.linkedin.com/in/javon-k-1b4127160" target="_blank" rel="noreferrer">
                    javon-k-1b4127160
                  </a>
                </span>
              </li>
            </ul>

            <h4>currently</h4>
            <ul>
              <li>
                <span className="k">operating</span>
                <span>gpu superclusters @ nvidia</span>
              </li>
              <li>
                <span className="k">researching</span>
                <span>real-time control · deep rl</span>
              </li>
              <li>
                <span className="k">building</span>
                <span>systematic trading systems</span>
              </li>
              <li>
                <span className="k">studying</span>
                <span>mathematics · financial engineering</span>
              </li>
              <li>
                <span className="k">growing</span>
                <span>oyster mushrooms</span>
              </li>
            </ul>

            <h4>stack of choice</h4>
            <ul>
              <li>
                <span className="k">ml/research</span>
                <span>pytorch · tensorflow · transformers · lora/qlora · mlflow</span>
              </li>
              <li>
                <span className="k">languages</span>
                <span>python · C · rust · java · typescript</span>
              </li>
              <li>
                <span className="k">hpc/infra</span>
                <span>slurm · fairshare · torchrun/ddp · nccl</span>
              </li>
              <li>
                <span className="k">cloud/serving</span>
                <span>aws · docker · kubernetes · fastapi · nginx</span>
              </li>
              <li>
                <span className="k">quant</span>
                <span>quantconnect · alpaca · ib api</span>
              </li>
              <li>
                <span className="k">tooling</span>
                <span>uv · linux · macos · prometheus/grafana</span>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}