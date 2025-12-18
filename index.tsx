import React from 'react';
import ReactDOM from 'react-dom/client';
import { PostHogProvider } from 'posthog-js/react';
import App from './src/App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <PostHogProvider
      apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
      options={{
        api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
        opt_out_capturing_by_default: true,
        capture_pageview: false,
        capture_pageleave: false,
        session_recording: {
            maskAllInputs: true,
            maskTextSelector: "*"
        }
      }}
    >
      <App />
    </PostHogProvider>
  </React.StrictMode>
);