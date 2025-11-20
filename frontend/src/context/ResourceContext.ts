/**
 * - Defines a React Context for managing and sharing resource-related data across the app.
 * - Used to make resources accessible to all components that need them.
 */

// Imports React's createContext to define a shared data store for resources.
import { createContext } from 'react';

// Imports the TypeScript type that describes what data and functions the context exposes.
import type { ResourceContextType } from './ResourceTypes';

// Creates the actual context, with an initial value of undefined.
// Components will later use this through the ResourceProvider.
export const ResourceContext = createContext<ResourceContextType | undefined>(undefined);
