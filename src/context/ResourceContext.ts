/**
 * ResourceContext
 * - Defines a React Context for managing and sharing resource-related data across the app.
 * - Used to make resources (created, edited, deleted) accessible to all components that need them.
 *
 * Usage:
 * - Provided globally through ResourceProvider (in useResources.ts).
 * - Consumed by:
 *   → AdminDash.tsx — to create, edit, and delete resources.
 *   → UserDash.tsx — to view and book available resources.
 *   → ResourceSection.tsx / ResourceCard.tsx — for rendering individual resources.
 *
 * Notes:
 * - The context type (ResourceContextType) ensures consistent data structure and actions.
 * - Initially set to `undefined` so consuming components can detect missing provider setup.
 * - Purely defines the context; logic is implemented inside the ResourceProvider.
 */

import { createContext } from 'react';
// Imports React's createContext to define a shared data store for resources.

import type { ResourceContextType } from './ResourceTypes';
// Imports the TypeScript type that describes what data and functions the context exposes.

// Creates the actual context, with an initial value of undefined.
// Components will later use this through the ResourceProvider.
export const ResourceContext = createContext<ResourceContextType | undefined>(undefined);
