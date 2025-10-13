import base from '../users.json';
import { sha256Hash } from './crypto.ts';


// creates the User type similar to a struct in other languages
export type User = {
  username: string;
  password: string; // hashed password
};

// key to use for localStorage
// this is what we will use to retreive the users from localStorage in the browser
const STORAGE_KEY = 'campusbook_users';

export function loadUsers(): User[] {

    // try to load from localStorage
    // this can fail if the data is malformed or not present
    try {
        // get the raw string from localStorage
        const raw = localStorage.getItem(STORAGE_KEY);

        // if we have data, parse it as JSON and return it as an array of User objects
        if (raw) return JSON.parse(raw) as User[];

    // catch any errors (e.g. JSON parsing errors)
    } catch (e) { /* ignore */ }
    
    // if we fail to load from localStorage, return the default users from users.json
    // this behaviour will mean that on first load, we use the users.json file
    // and on subsequent loads, we use the data in localStorage
    // this data is persistent across page reloads and browser restarts
    return base.users.map((u: User) => ({ ...u }));

}

export function saveUsers(list: User[]) {

    // save the list of users to localStorage as a JSON string
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// ensure that we have some users in localStorage
// if not, seed it with the base users from users.json
export function ensureSeeded() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    saveUsers(loadUsers()); // saves the base users into storage
  }
}

export async function createAccount(username: string, password: string) {
  const normalized = username.trim().toLowerCase();
  const users = loadUsers();
  if (users.some(u => u.username.toLowerCase() === normalized)) {
    return { ok: false, reason: 'exists' };
  }
  const hashed = await sha256Hash(password);
  users.push({ username: username.trim(), password: hashed });
  saveUsers(users);
  return { ok: true };
}

export async function verifyCredentials(username: string, password: string) {
  const normalized = username.trim().toLowerCase();
  const users = loadUsers();
  const found = users.find(u => u.username.toLowerCase() === normalized);
  if (!found) return { ok: false, reason: 'no_user' };
  const hashed = await sha256Hash(password);
  return { ok: hashed === found.password };
}
