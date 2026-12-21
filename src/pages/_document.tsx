import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="Javon Kitson — AI/ML HPC cluster engineer at NVIDIA. GPU superclusters, Slurm scheduling, and applied ML research." />
        <meta name="color-scheme" content="light dark" />
        <meta property="og:title" content="Javon Kitson" />
        <meta property="og:description" content="AI/ML HPC cluster engineer at NVIDIA — GPU superclusters, scheduling, and applied research" />
        <meta property="og:type" content="website" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}