// Lets `tsc --noEmit` resolve the stylesheet import in _app.tsx on a fresh
// checkout. Next generates the same declaration in next-env.d.ts, but only
// after the first `next dev` or `next build`, and that file is not committed.
declare module '*.css';
