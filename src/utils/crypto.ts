/**
 * crypto.ts
 * ---------------------------------------------
 * Utility module that provides cryptographic helper functions.
 *
 * Exports:
 * - sha256Hash(): Converts a given string into a SHA-256 hash (hex format).
 *
 * Used in:
 * - users.ts → for securely storing and verifying user passwords.
 */

// 🔐 Converts a plain text string into a SHA-256 hash (hexadecimal)
export async function sha256Hash(message: string) {
  const textEncoder = new TextEncoder(); // Converts text into binary data
  const data = textEncoder.encode(message); // Encode string → Uint8Array

  const hashBuffer = await crypto.subtle.digest('SHA-256', data); // Compute SHA-256 hash
  const hashArray = Array.from(new Uint8Array(hashBuffer)); // Convert hash buffer → byte array
  const hexHash = hashArray.map((b) => b.toString(16).padStart(2, '0')).join(''); // Bytes → hex string

  return hexHash; // Return final hashed value
}
