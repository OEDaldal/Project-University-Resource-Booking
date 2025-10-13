// helper function to hash a string using SHA-256
export async function sha256Hash(message: string) {
  const textEncoder = new TextEncoder();
  const data = textEncoder.encode(message); // Encode the string into a Uint8Array

  const hashBuffer = await crypto.subtle.digest('SHA-256', data); // Hash the data

  const hashArray = Array.from(new Uint8Array(hashBuffer)); // Convert buffer to byte array
  const hexHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join(''); // Convert bytes to hex string

  return hexHash;
}