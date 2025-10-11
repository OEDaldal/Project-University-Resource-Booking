import React from 'react';
import { createRoot } from 'react-dom/client'; // <-- Add this import
import { StrictMode } from 'react';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
