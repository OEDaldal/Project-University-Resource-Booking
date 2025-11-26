/**
 * - The `Resource` interface defines what a single resource looks like
 * - The `ResourceContextType` interface defines what the context provides to the app.
 *
 * UPDATE:
 * - Added `id: number` so resources carry their database primary key.
 * - Normalized `tags` to `string[]` (backend returns JSON array, frontend uses arrays).
 */

import React from 'react';

// Describes dates and times when a resource is unavailable
export interface Unavailability {
  // Optional numeric ID from the database (PRIMARY KEY in `unavailability` table)
  // Present when the entry has been persisted to the backend.
  id?: number;

  // ISO date string, e.g. "2025-11-24"
  date: string;
  // Optional start/end times (can be omitted for full-day unavailability)
  startTime?: string;
  endTime?: string;
  reason?: string;
}

// Describes a single resource entity
export interface Resource {
  // NEW: numeric ID from the database (PRIMARY KEY in `resources` table)
  id: number;
  title: string;
  category: string;
  // UPDATED: always use string[] for tags; backend stores tags as JSON array
  tags: string[];
  capacity: number;
  imageUrl: string;
  location: string;
  isAvailable: boolean;
  description: string;

  // Tracks which specific date/time slots are booked for this resource in the UI
  bookedSlots: {
    date: string;
    time: string;
    status: 'pending' | 'approved' | 'rejected' | string; // keep string fallback for safety
  }[];

  // Optional list of unavailability periods for this resource
  unavailableDates?: Unavailability[];
}

// Defines the shape of the global resource context
export interface ResourceContextType {
  // The array of all available resources
  resources: Resource[];
  // Function to update the array
  setResources: React.Dispatch<React.SetStateAction<Resource[]>>;

  loading: boolean;
  error: string | null;
}
