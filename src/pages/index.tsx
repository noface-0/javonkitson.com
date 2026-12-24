import React from 'react';
import Head from 'next/head';
import Topbar from '../components/Topbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ParallaxGrid from '../components/ParallaxGrid';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Javon Kitson — AI/ML HPC Cluster Engineer</title>
      </Head>
      <ParallaxGrid />
      <Topbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
