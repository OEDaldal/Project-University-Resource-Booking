/**
 * users.ts
 * ---------------------------------------------
 * Handles all user-related logic for the CampusBook app.
 *
 * Responsibilities:
 * - Load, save, and seed user data (stored in localStorage or users.json).
 * - Create new user accounts with hashed passwords.
 * - Verify login credentials (username, password, role).
 * - Retrieve current logged-in user details.
 *
 * Notes:
 * - Uses `crypto.ts` for SHA-256 password hashing.
 * - Persists user data between sessions via localStorage.
 * - On first run, seeds localStorage with default users from users.json.
 */

import base from '../users.json';
import { sha256Hash } from './crypto.ts';

// Defines the structure of a User object
export type User = {
  firstName?: string;
  lastName?: string;
  username: string;
  password: string;
  email?: string;
  role?: string;
};

// Storage key for localStorage persistence
const STORAGE_KEY = 'campusbook_users';

/**
 * Loads users from localStorage (if available),
 * or falls back to users.json for initial seeding.
 */
export function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as User[];
  } catch {
    /* ignore malformed data */
  }
  // Fallback: load default users from users.json
  return base.users.map((u: User) => ({ ...u }));
}

/**
 * Saves a given list of users to localStorage.
 */
export function saveUsers(list: User[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

/**
 * Ensures that localStorage is initialized with at least one user list.
 * If empty, it seeds from users.json.
 */
export function ensureSeeded() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    saveUsers(loadUsers());
  }
}

/**
 * Creates a new user account.
 * Validates input, checks for duplicates, hashes password, and saves to storage.
 */
export async function CreateAccount(
  firstName: string,
  lastName: string,
  username: string,
  email: string,
  password: string,
  confirmPassword: string,
  role: string = 'user'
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
    username: normalized,
    email,
    password: hashed,
    role,
    firstName,
    lastName,
  });

  saveUsers(users);
  return { ok: true };
}

/**
 * Verifies a user's login credentials.
 * Compares hashed password and ensures correct role.
 */
export async function verifyCredentials(username: string, password: string, role: string) {
  const normalized = username.trim().toLowerCase();
  const users = loadUsers();
  const found = users.find((u) => u.username.toLowerCase() === normalized);

  if (!found) return { ok: false, reason: 'no_user' };

  const hashed = await sha256Hash(password);
  if (found.password !== hashed) return { ok: false, reason: 'bad_pass' };

  if (found.role !== role) {
    console.log(`Role mismatch: expected ${found.role}, got ${role}`);
    return { ok: false, reason: 'bad_role' };
  }

  return { ok: true };
}

/**
 * Returns the current logged-in user object (if any).
 */
export function getCurrentUser() {
  const username = localStorage.getItem('username');
  if (!username) return undefined;
  const users = loadUsers();
  return users.find((u) => u.username === username.toLowerCase());
}

/*
 * JSON USERS FOR TESTING LOGIN
 * -----------------------------
 * Must clear users with: resetCampusbookUsers();
 *
 * username: user     password: password   Role: student
 * username: admin    password: admin      Role: admin
 */
