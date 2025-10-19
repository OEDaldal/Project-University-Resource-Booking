import { useContext } from 'react';
import { ResourceContext } from './ResourceContext';

/**
 * Custom hook for accessing the Resource context
 */
export const useResources = () => {
  const context = useContext(ResourceContext);
  if (!context) {
    throw new Error('useResources must be used within a ResourceProvider');
  }
  return context;
};
