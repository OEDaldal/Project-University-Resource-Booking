/**
 * ResourceTypes
 * - Defines TypeScript interfaces used throughout the app for resource management.
 * - Provides structure for both individual resources and the ResourceContext.
 *
 * Usage:
 * - Imported by:
 *   → ResourceContext.ts — defines the context type.
 *   → ResourceProvider.tsx — enforces type-safe state for `resources` and `setResources`.
 *   → AdminDash.tsx / UserDash.tsx — for rendering and managing resources.
 *   → ResourceSection.tsx / ResourceCard.tsx — to type props related to resources.
 *
 * Notes:
 * - The `Resource` interface defines what a single resource looks like (title, location, etc.).
 * - The `ResourceContextType` interface defines what the context provides to the app.
 */

// Describes a single resource entity (e.g., room, lab, equipment)
export interface Resource {
  title: string; // The name of the resource (e.g., “Study Room 101”)
  category: string; // The type/category of the resource (e.g., “Study Room”, “Lab”)
  tags: string[]; // List of descriptive tags (e.g., ["quiet", "whiteboard"])
  capacity: number; // How many people the resource can accommodate
  imageUrl: string; // URL to an image representing the resource
  location: string; // Physical location or building information
  isAvailable: boolean; // Whether the resource is currently available for booking
  description: string; // Short text explaining what the resource is
}

// Defines the shape of the global resource context
export interface ResourceContextType {
  resources: Resource[]; // The array of all available resources
  setResources: React.Dispatch<React.SetStateAction<Resource[]>>; // Function to update the array
}

export interface Booking {
  username: string;
  resourceTitle: string;
  resourceLocation: string;
  bookedAt: string;
}
