import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Topbar from '../components/Topbar';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ParallaxGrid from '../components/ParallaxGrid';
import useClock from '../components/useClock';

// Hero contains FlowField (canvas-style ASCII renderer w/ ResizeObserver + RAF).
// Client-only render keeps SSR clean.
const Hero = dynamic(() => import('../components/Hero'), { ssr: false });

export default function HomePage() {
  const time = useClock();

  return (
    <>
      <Head>
        <title>Javon Kitson — AI/ML HPC Cluster Engineer</title>
      </Head>
      <ParallaxGrid />
      <Topbar time={time} />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <div id="work"></div>
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
