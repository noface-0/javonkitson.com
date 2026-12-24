import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Topbar from './Topbar';
import ParallaxGrid from './ParallaxGrid';
import FlowField from './FlowField';
import Footer from './Footer';
import useClock from './useClock';

interface ErrorScreenProps {
  /** Big first line of the heading: '404', '500', 'Error'. */
  code: string;
  /** Outlined second line of the heading. */
  headline: string;
  /** Shown in the status row and the tab title. */
  status: string;
  /** One or two sentences under the heading. */
  message: string;
  /** What the visitor can do next, shown in the meta rows. */
  hint: string;
  /** Offer a "try again" link back to the same address (for failures, not for missing pages). */
  retry?: boolean;
}

const MAX_PATH = 64;

export default function ErrorScreen({ code, headline, status, message, hint, retry }: ErrorScreenProps) {
  const time = useClock();
  const [path, setPath] = useState('');
  const [here, setHere] = useState('/');

  // The address is only known in the browser; these pages are static HTML.
  useEffect(() => {
    setPath(window.location.pathname + window.location.search);
    // Full URL, not the bare path: a path that starts with // would be read
    // as another site's address if used as a link on its own.
    setHere(window.location.href);
  }, []);

  const shownPath = path.length > MAX_PATH ? path.slice(0, MAX_PATH - 1) + '…' : path;

  return (
    <>
      <Head>
        <title>{`${status} — Javon Kitson`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <ParallaxGrid />
      <Topbar time={time} />

      <section className="hero shell error-hero">
        <div className="hero-left">
          <div className="hero-meta">
            <span className="k">status</span>
            <span>{status}</span>
            <span className="k">path</span>
            <span className="error-path">{shownPath || '—'}</span>
            <span className="k">next</span>
            <span>{hint}</span>
          </div>
          <div className="hero-name">
            <h1>
              {code}
              <br />
              <span className="stroke">{headline}</span>
              <span className="accent">.</span>
            </h1>
            <p className="tagline">
              {message}
              <span className="blink"></span>
            </p>
          </div>
        </div>
        <FlowField />
      </section>

      <div className="shell error-links">
        <div className="contact-links" style={{ textAlign: 'left' }}>
          {retry ? (
            <a href={here}>
              <span>
                <span className="k">retry</span>
                <br />
                <span style={{ fontSize: 18 }}>try this page again</span>
              </span>
              <span className="arrow">↻</span>
            </a>
          ) : (
            <a href="/#about">
              <span>
                <span className="k">about</span>
                <br />
                <span style={{ fontSize: 18 }}>who I am</span>
              </span>
              <span className="arrow">↗</span>
            </a>
          )}
          <a href="/">
            <span>
              <span className="k">home</span>
              <br />
              <span style={{ fontSize: 18 }}>javonkitson.com</span>
            </span>
            <span className="arrow">↗</span>
          </a>
          <a href="/#work">
            <span>
              <span className="k">work</span>
              <br />
              <span style={{ fontSize: 18 }}>things I&apos;ve built</span>
            </span>
            <span className="arrow">↗</span>
          </a>
          <a href="mailto:javonkitson@gmail.com">
            <span>
              <span className="k">email</span>
              <br />
              <span style={{ fontSize: 18 }}>javonkitson@gmail.com</span>
            </span>
            <span className="arrow">↗</span>
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}
