import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ensureSeeded } from './utils/users.ts';

//React Context Providers that let components share state
import { ResourceProvider } from './context/ResourceProvider.tsx';
import { BookingProvider } from './context/BookingProvider.tsx';

// Initialize base users if not already stored
ensureSeeded();
// This runs once when the app loads — ensures user data exists in localStorage

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    {/* Global Context Providers wrap <App /> make resources and bookings available to all components inside */}
    <ResourceProvider>
      <BookingProvider>
        <App />
      </BookingProvider>
    </ResourceProvider>
  </StrictMode>
);
