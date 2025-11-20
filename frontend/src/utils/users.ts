/**
 * Handles all user-related logic for the CampusBook app.
 *
 * Update: All storage key constants have been centralized in `context/storageKeys.ts`
 * to ensure consistent access across modules.
 */

import base from '../users.json';
import { sha256Hash } from './crypto.ts';
import { USERS_KEY } from '../context/storageKeys'; // Centralized key for users

// Defines the structure of a User object
export type User = {
  firstName?: string;
  lastName?: string;
  username: string;
  password: string;
  email?: string;
  role?: string;
};

// Loads users from localStorage (if available),
// or falls back to users.json for initial seeding.
export function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY); // Uses centralized storage key from context/storageKeys.ts
    if (raw) return JSON.parse(raw) as User[];
  } catch {
    /* ignore malformed data */
  }
  // Fallback: load default users from users.json
  return base.users.map((u: User) => ({ ...u }));
}

// Saves a given list of users to localStorage.
export function saveUsers(list: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list)); // USERS_KEY: centralized storage slot for users
}

// Ensures localStorage has an initial user list.
// If missing, seeds default users from users.json.
export function ensureSeeded() {
  if (!localStorage.getItem(USERS_KEY)) {
    saveUsers(loadUsers());
  }
}

// Creates a new user account.
// Validates input, checks for duplicates, hashes password, and saves to storage.
export async function CreateAccount(
  firstName: string,
  lastName: string,
  username: string,
  email: string,
  password: string,
  confirmPassword: string,
  role: string = 'student'
) {
  const normalized = username.trim().toLowerCase();
  const users = loadUsers();

  const match = password === confirmPassword;
  const mailFormat = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validEmail = mailFormat.test(email);

  if (!match) return { ok: false, reason: 'passMismatch' };
  if (!validEmail) return { ok: false, reason: 'invalidEmail' };
  if (!username || !email || !password || !confirmPassword)
    return { ok: false, reason: 'emptyFields' };
  if (role !== 'student' && role !== 'faculty' && role !== 'admin')
    return { ok: false, reason: 'invalidRole' };

  if (users.some((u) => u.username.toLowerCase() === normalized))
    return { ok: false, reason: 'exists' };

  const hashed = await sha256Hash(password);

  users.push({
    firstName,
    lastName,
    username: normalized,
    email,
    password: hashed,
    role,
  });

  saveUsers(users);
  return { ok: true };
}

// Verifies a user's credentials during login.
// - Checks existence
// - Compares hashed password
// - Confirms selected role matches stored role
export async function verifyCredentials(username: string, password: string, role: string) {
  const normalized = username.trim().toLowerCase();
  const users = loadUsers();
  const found = users.find((u) => u.username.toLowerCase() === normalized);

  if (!found) return { ok: false, reason: 'no_user' };

  const hashed = await sha256Hash(password);
  if (found.password !== hashed) return { ok: false, reason: 'bad_pass' };

  if (found.role !== role) {
    console.log(`[verifyCredentials] Role mismatch: expected ${found.role}, got ${role}`);
    return { ok: false, reason: 'bad_role' };
  }

  return { ok: true };
}

/*
 * JSON USERS FOR TESTING LOGIN
 * -----------------------------
 * Clear users with: resetCampusbookUsers()
 *
 * username: user     password: password   role: student
 * username: admin    password: admin      role: admin
 */
