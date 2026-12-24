# javonkitson.com

Personal portfolio website of Javon Kitson — AI/ML HPC Cluster Engineer, specializing in high-performance infrastructure and distributed training systems.

## Overview

Portfolio website built with Next.js and TypeScript, with a terminal-inspired design aesthetic. The site showcases my experience in AI/ML infrastructure, GPU cluster architecture, and research projects in generative models and deep reinforcement learning.

## Stack

- **Framework:** Next.js 16 (static export)
- **Language:** TypeScript
- **Styling:** Custom CSS with CSS Variables
- **Fonts:** JetBrains Mono, Instrument Serif

## Getting Started

### Prerequisites

- Node.js 20.9+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/noface-0/javonkitson.com.git
cd javonkitson.com

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Create the static export in out/
npm run build

# Preview it locally
npx serve out
```

## Deployment

The site is hosted on AWS Amplify. Every push to `main` builds and deploys it,
and every pull request gets a preview URL. `amplify.jsonc` holds the one
setting kept in the repo: unknown paths are answered with the styled 404 page.

## Project Structure

```
javonkitson.com/
├── public/
│   ├── favicon.ico
│   ├── og.png               # link-preview image
│   ├── JavonKResumev4.pdf   # same file as v5, kept so old links resolve
│   ├── JavonKResumev5.pdf
│   ├── AAI590Capstone.pdf
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── ErrorScreen.tsx    # shared layout for the 404 and crash pages
│   │   ├── Experience.tsx
│   │   ├── FlowField.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── ParallaxGrid.tsx   # fixed grid layer behind the page
│   │   ├── Projects.tsx
│   │   ├── ThemeContext.tsx
│   │   ├── Topbar.tsx
│   │   └── useClock.ts
│   ├── pages/
│   │   ├── 404.tsx
│   │   ├── _app.tsx
│   │   ├── _document.tsx
│   │   ├── _error.tsx
│   │   └── index.tsx
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── css.d.ts
├── amplify.jsonc
├── LICENSE
├── next.config.js
├── tsconfig.json
└── package.json
```

## Customization

### Updating Content

- **Experience:** Edit `src/components/Experience.tsx`
- **Projects:** Edit `src/components/Projects.tsx`
- **About Section:** Edit `src/components/About.tsx`
- **Contact Info:** Edit `src/components/Contact.tsx`

### Theme Colors

Theme colors are defined in `src/styles/globals.css` using CSS variables:

```css
:root {
  --bg: #f7f1ea;        /* Light background */
  --ink: #3a2e3a;       /* Text color */
  --accent: oklch(...); /* Accent color */
}

[data-theme="ink"] {
  --bg: #1a141a;        /* Dark background */
  --ink: #f7f1ea;       /* Light text */
}
```

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contact

- **Email:** javonkitson@gmail.com
- **GitHub:** [@noface-0](https://github.com/noface-0)
- **LinkedIn:** [javonkitson](https://www.linkedin.com/in/javon-k-1b4127160/)

## License

The source code is under the MIT License, so you can reuse and adapt it for
your own site. The personal content is not licensed: the name, biography, work
history, contact details, and the documents and preview image in `public/`.
Replace those with your own. See [LICENSE](LICENSE) for the exact scope.

---
