/**
 * Utility module that provides cryptographic helper functions.
 */

// Converts a plain text string into a SHA-256 hash (hexadecimal)
export async function sha256Hash(message: string) {
  const textEncoder = new TextEncoder();
  const data = textEncoder.encode(message);

  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hexHash = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');

  return hexHash; // Return final hashed value
}
