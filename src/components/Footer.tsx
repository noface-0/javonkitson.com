import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer shell">
      <div>© {year} javon kitson</div>
      <div style={{ textAlign: 'center' }}>designed in the terminal · built with care</div>
      <div className="right">
        v3.5 · built {process.env.NEXT_PUBLIC_BUILD_DATE}
      </div>
    </footer>
  );
}
