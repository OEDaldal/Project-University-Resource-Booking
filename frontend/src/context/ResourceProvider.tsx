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

// Define the provider component that wraps the app and provides shared resource data
export const ResourceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start with an empty array
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/resources", { credentials: "include"});

        if (!response.ok) {
          throw new Error(`Error fetching resources: ${response.statusText}`);
        }

        const data = await response.json();

        setResources(data.resources || []);
      } catch (err: any) {
        console.error("Error fetching resources:", err);
        setError(err.message ?? "Failed to load resources");
        setResources([]);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  // Provide the resources array and setter to all child components
  return (
    <ResourceContext.Provider value={{ resources, setResources, loading, error }}>
      {children}
    </ResourceContext.Provider>
  );
};
