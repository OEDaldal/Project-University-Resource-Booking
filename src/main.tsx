// import React from 'react';
import { createRoot } from 'react-dom/client'; // <-- Add this import
import { StrictMode } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.tsx';
import { ensureSeeded } from './utils/users.ts';

ensureSeeded(); // make sure we have some users in localStorage

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
