/**
 * - The `Resource` interface defines what a single resource looks like
 * - The `ResourceContextType` interface defines what the context provides to the app.
 */
import React from 'react';

// Describes dates and times when a resource is unavailable
export interface Unavailability {
  date: string;
  startTime?: string;
  endTime?: string;
  reason?: string;
}

// Describes a single resource entity
export interface Resource {
  title: string;
  category: string;
  tags: string | string[];
  capacity: number;
  imageUrl: string;
  location: string;
  isAvailable: boolean;
  description: string;
  bookedSlots: { date: string; time: string; status: string }[];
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
