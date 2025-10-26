/**
 * useBookings Hook
 * - Custom React hook for safely accessing the ResourceContext.
 * - Provides global access to resources and the setter function.
 * - Used in components that display or modify resources
 */

import { useContext } from 'react';
import { ResourceContext } from './ResourceContext';

// Custom hook for accessing the Resource context
export const useResources = () => {
  const context = useContext(ResourceContext);
  if (!context) {
    throw new Error('useResources must be used within a ResourceProvider');
  }
  return context;
};
