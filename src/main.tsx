// ----------------------------
// This is the entry point of the React app.
// It’s where the app gets connected (mounted) to the <div id="root"> inside index.html.
// It also wraps the App with context providers so data can be shared globally.
// ----------------------------

import React, { StrictMode } from 'react';
// Import React itself (needed for JSX) and StrictMode (a helper for catching common issues)

import { createRoot } from 'react-dom/client';
// 'createRoot' is the modern React 18 way to render apps (replaces the old ReactDOM.render)

import App from './App.tsx';
// Import the main App component — this is the "router" and top-level layout

import 'bootstrap/dist/css/bootstrap.min.css';
// Import Bootstrap’s default CSS styles to use its components (buttons, modals, etc.)

// Seed default users on first run
import { ensureSeeded } from './utils/users.ts';
// This function checks if there are users in localStorage; if not, it loads some default ones
// (kind of like preloading fake data for testing)

// Global state providers
import { ResourceProvider } from './context/ResourceProvider.tsx';
import { BookingProvider } from './context/BookingProvider.tsx';
// These are React Context Providers that let components share state
// Example: ResourceProvider lets you access "resources" (like rooms) anywhere in the app
// BookingProvider does the same for bookings/reservations

// Initialize base users if not already stored
ensureSeeded();
// This runs once when the app loads — ensures user data exists in localStorage

// ----------------------------
//  CREATE THE REACT ROOT AND RENDER THE APP
// ----------------------------

// Find the <div id="root"> in the index.html and create a React root there
createRoot(document.getElementById('root') as HTMLElement).render(
  // Wrap everything in <StrictMode> to help catch potential bugs in development
  <StrictMode>
    {/* Global Context Providers wrap <App /> */}
    {/* These make resources and bookings available to all components inside */}
    <ResourceProvider>
      <BookingProvider>
        {/* The main component that controls routing and renders pages */}
        <App />
      </BookingProvider>
    </ResourceProvider>
  </StrictMode>
);
