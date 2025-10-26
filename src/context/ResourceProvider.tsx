/**
 * - Provides global access to all resource data via React Context.
 * - Manages state for adding, editing, and deleting resources
 * - Persists resource data in localStorage to maintain state across browser sessions.
 * - Reads from localStorage on initial render and writes back whenever resources change.
 * - Uses ResourceContext to share `resources` and `setResources` throughout the app.
 */

import React, { useState, useEffect } from 'react';
import { ResourceContext } from './ResourceContext';
import type { Resource } from './ResourceTypes';
import { RESOURCES_KEY } from './storageKeys';

// Define the provider component that wraps the app and provides shared resource data
export const ResourceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize resources from localStorage if they exist, or start with an empty array
  const [resources, setResources] = useState<Resource[]>(() => {
    try {
      const raw = localStorage.getItem(RESOURCES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      // If parsing fails or localStorage is unavailable, return an empty list
      return [];
    }
  });

  // Whenever resources change, save the updated list back to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(RESOURCES_KEY, JSON.stringify(resources));
    } catch (e) {
      console.warn('Failed to save resources to localStorage:', e);
    }
  }, [resources]);

  // Provide the resources array and setter to all child components
  return (
    <ResourceContext.Provider value={{ resources, setResources }}>
      {children}
    </ResourceContext.Provider>
  );
};
