/**
 * Utility to resolve resource image paths.
 * 
 * Since images are located in the `public/resource-images` directory,
 * we can simply reference them by their path relative to the root.
 * Vite serves the `public` directory at the root path.
 */

export function getResourceImage(imageName: string): string {
    if (!imageName) {
        // Return a placeholder or empty string if no image name provided
        return '/resource-images/default-placeholder.png'; // Ensure you have a placeholder or handle this
    }

    // If the image name already looks like a path or URL, return it
    if (imageName.startsWith('http') || imageName.startsWith('/')) {
        return imageName;
    }

    // Otherwise, assume it's a filename in the resource-images folder
    return `/resource-images/${imageName}`;
}
