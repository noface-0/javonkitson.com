import React from 'react';
import ErrorScreen from '../components/ErrorScreen';

// Exported as out/404.html. Amplify serves it for unknown paths through
// spa_fallback in amplify.jsonc (with status 200; the page is noindex).
export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      headline="Not found"
      status="404 · not found"
      message="Nothing is scheduled at this address. The page may have moved, or the link was mistyped."
      hint="check the address, or pick a link below"
    />
  );
}
