import React from 'react';
import ErrorScreen from '../components/ErrorScreen';

// Next renders this when a page throws in the browser. Missing pages use
// 404.tsx and host failures use 500.tsx; this is the fallback for the rest.
export default function RuntimeError() {
  return (
    <ErrorScreen
      code="Error"
      headline="It broke"
      status="error · page crashed"
      message="This page hit a problem while loading. Reloading usually clears it."
      hint="reload, or pick a link below"
      retry
    />
  );
}
