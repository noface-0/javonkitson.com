import React from 'react';
import type { AppProps } from 'next/app';
import { Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '../components/ThemeContext';
import '../styles/globals.css';

// Fonts are downloaded at build time and served from this site, so visitors'
// browsers never contact Google. globals.css reads them through the two
// variables set below.
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], display: 'swap' });

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <style>{`:root{--font-mono:${mono.style.fontFamily};--font-serif:${serif.style.fontFamily}}`}</style>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
