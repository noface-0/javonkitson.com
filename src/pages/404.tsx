import React from 'react';
import ErrorScreen from '../components/ErrorScreen';

// Exported as out/404.html. The host has to be told to serve it for unknown
// paths: nginx.conf does that for the Docker image.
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
