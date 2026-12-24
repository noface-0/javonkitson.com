/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    // Shown in the footer. Set once per build, so it can't drift from the
    // code the way a hand-typed date does.
    NEXT_PUBLIC_BUILD_DATE: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'America/Los_Angeles',
    }),
  },
}

module.exports = nextConfig
