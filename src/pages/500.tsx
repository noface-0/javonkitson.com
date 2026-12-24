import React from 'react';
import ErrorScreen from '../components/ErrorScreen';

// Exported as out/500.html, for the host to serve when it fails (see nginx.conf).
export default function ServerError() {
  return (
    <ErrorScreen
      code="500"
      headline="It broke"
      status="500 · server error"
      message="Something failed on my side, not yours. Give it a moment and try again."
      hint="try again shortly, or pick a link below"
      retry
    />
  );
}
