/**
 * ResourceProvider
 * - Provides global access to all resource data via React Context.
 * - Manages state for adding, editing, and deleting resources (rooms, labs, etc.).
 * - Persists resource data in localStorage to maintain state across browser sessions.
 *
 * Usage:
 * - Wraps the app (or relevant parts) inside index.tsx or App.tsx:
 *      <ResourceProvider>
 *        <App />
 *      </ResourceProvider>
 *
 * - Consumed by:
 *   → AdminDash.tsx — for creating, editing, and deleting resources.
 *   → UserDash.tsx — for viewing and booking available resources.
 *   → ResourceSection.tsx and ResourceCard.tsx — for displaying resources visually.
 *
 * Notes:
 * - Reads from localStorage on initial render and writes back whenever resources change.
 * - Uses ResourceContext to share `resources` and `setResources` throughout the app.
 */

import React, { useState, useEffect } from 'react';
// React hooks: useState (for state management), useEffect (for side effects like localStorage sync)

import { ResourceContext } from './ResourceContext';
// Imports the ResourceContext created in ResourceContext.tsx — this provider will fill it with data.

import type { Resource } from './ResourceTypes';
// Type definition for what a single resource looks like (title, capacity, availability, etc.)

// Define a constant key for storing and retrieving resource data from localStorage
const STORAGE_KEY = 'campusbook_resources';

// Define the provider component that wraps the app and provides shared resource data
export const ResourceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 🔹 Initialize resources from localStorage if they exist, or start with an empty array
  const [resources, setResources] = useState<Resource[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      // If parsing fails or localStorage is unavailable, return an empty list
      return [];
    }
  });

  // 🔹 Whenever resources change, save the updated list back to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
    } catch (e) {
      console.warn('Failed to save resources to localStorage:', e);
    }
  }, [resources]);

  // 🔹 Provide the resources array and setter to all child components
  return (
    <ResourceContext.Provider value={{ resources, setResources }}>
      {children}
    </ResourceContext.Provider>
  );
};
