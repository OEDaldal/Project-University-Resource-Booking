/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * ResourceProvider
    UpdateL
 * - Uses centralized API helper api.getResources()
 * - Returns Normalized backend response fields 
 * - Ensures Resource objects match the frontend Resource type exactly.
 *
 */

import React, { useState, useEffect } from 'react';
import { ResourceContext } from './ResourceContext';
import type { Resource } from './ResourceTypes';
import { api } from '../api';

export const ResourceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * UPDATE:
   *  This now uses `api.getResources()` instead of raw fetch().
   *  Centralizes cookie handling + error normalization.
   */

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      setError(null);

      try {
        // Fetch normalized backend data
        const data = await api.getResources();

        const mapped: Resource[] = data.resources.map((r: any) => ({
          ...r,
          bookedSlots: r.bookedSlots ?? [],
          unavailableDates: r.unavailableDates ?? [],
        }));

        setResources(mapped);
      } catch (err: any) {
        console.error('Error fetching resources:', err);
        setError(err.message ?? 'Failed to load resources');
        setResources([]);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  return (
    <ResourceContext.Provider value={{ resources, setResources, loading, error }}>
      {children}
    </ResourceContext.Provider>
  );
};
