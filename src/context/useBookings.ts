/**
 * useResources Hook
 * - Custom React hook for safely accessing the ResourceContext.
 * - Provides global access to resources and the setter function.
 *
 * Usage:
 * - Used in components that display or modify resources, such as:
 *   → AdminDash.tsx — to add, edit, and delete resources.
 *   → UserDash.tsx — to view available resources for booking.
 *   → ResourceSection.tsx / ResourceCard.tsx — to render resource data dynamically.
 *
 * Notes:
 * - Must be used within a <ResourceProvider>; throws an error otherwise.
 * - Returns the context value: { resources, setResources }.
 * - Promotes cleaner and safer context usage by avoiding direct access via useContext(ResourceContext).
 */

import { useContext } from 'react';
// React hook that allows components to consume a context's current value.

import { ResourceContext } from './ResourceContext';
// Imports the ResourceContext defined earlier, which stores shared resource data.

/**
 * Custom hook for accessing the Resource context safely.
 * Throws an error if used outside a ResourceProvider to prevent undefined access.
 */
export const useResources = () => {
  // Access the ResourceContext value
  const context = useContext(ResourceContext);

  // Safety check — ensures the hook is used only within the proper provider
  if (!context) {
    throw new Error('useResources must be used within a ResourceProvider');
  }

  // Return the context value containing { resources, setResources }
  return context;
};
