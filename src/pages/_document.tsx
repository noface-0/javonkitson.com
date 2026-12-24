import { Html, Head, Main, NextScript } from 'next/document'

// Runs before the page paints, so a visitor on a dark system (or with a saved
// choice) never sees a flash of the light theme. Mirrors the rules in
// ThemeContext.tsx: saved choice, then system preference, then light.
const themeScript = `(function(){try{var t;try{t=localStorage.getItem('jk-theme')}catch(e){}if(t!=='light'&&t!=='ink'){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'ink':'light'}document.documentElement.dataset.theme=t;document.body.dataset.theme=t}catch(e){}})()`

const SITE = 'https://javonkitson.com'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/android-chrome-192x192.png" />
        <meta name="description" content="Javon Kitson — AI/ML HPC cluster engineer at NVIDIA. GPU superclusters, Slurm scheduling, and applied ML research." />
        <meta name="color-scheme" content="light dark" />
        <meta property="og:title" content="Javon Kitson" />
        <meta property="og:description" content="AI/ML HPC cluster engineer at NVIDIA — GPU superclusters, scheduling, and applied research" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
