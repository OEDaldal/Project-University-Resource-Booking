import base from '../users.json';
import { sha256Hash } from './crypto.ts';


// creates the User type similar to a struct in other languages
export type User = {
  username: string;
  password: string; // hashed password
  email?: string;
  role?: string; // e.g. 'student' or 'admin'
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

export async function CreateAccount(username: string, email: string, password: string, confirmPassword: string, role: string = 'student') {

  // normalize username to avoid case sensitivity and leading/trailing spaces
  const normalized = username.trim().toLowerCase();

  const users = loadUsers();

  const match = password === confirmPassword;

  const mailFormat = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const validEmail = mailFormat.test(email);

  if (!match) {
    return { ok: false, reason: 'passMismatch' };
  }

  if (!validEmail) {
    return { ok: false, reason: 'invalidEmail' };
  }

  if (!username || !email || !password || !confirmPassword) {
    return { ok: false, reason: 'emptyFields' };
  }

  if (role !== 'student' && role !== 'faculty' && role !== 'admin') {
    return { ok: false, reason: 'invalidRole' };
  }


  // check if user already exists
  // this is done by using the same method on the users array
  // the same method returns true if any element in the array satisfies the provided testing function
  // in this case, we check if any user's username (converted to lowercase) matches the normalized username
  if (users.some(u => u.username.toLowerCase() === normalized)) {
    return { ok: false, reason: 'exists' };
  }

  const hashed = await sha256Hash(password);
  users.push({ username: normalized, password: hashed, email: email, role: role }); // role is set based on the parameter (defaults to 'student')
  saveUsers(users);
  return { ok: true };
}

export async function verifyCredentials(username: string, password: string, role: string) {
  const normalized = username.trim().toLowerCase(); // normalize username
  
  const users = loadUsers(); // load users from localStorage

  const found = users.find(u => u.username.toLowerCase() === normalized); // find user by normalized username

  if (!found) return { ok: false, reason: 'no_user' }; // user not found
  const hashed = await sha256Hash(password);

  if (found.password !== hashed) return { ok: false, reason: 'bad_pass' }; // password does not match

  if (found.role !== role) {
    console.log(`Role mismatch: expected ${found.role}, got ${role}`);
    return { ok: false, reason: 'bad_role' }; // role does not match
  }
  return { ok: true };
}
