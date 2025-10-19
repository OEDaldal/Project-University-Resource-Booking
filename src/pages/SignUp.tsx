/**
 * SignUp Page
 * ---------------------------------------------
 * Overview:
 * Allows new users (students and faculty) to create accounts for the CampusBook platform.
 * Performs client-side form validation and uses `CreateAccount()` for local persistence.
 * On successful registration, users are redirected to the Login page.
 *
 * Functionality:
 * - Collects and validates user details (name, username, email, password, role).
 * - Prevents duplicate usernames and mismatched passwords via `CreateAccount()` utility.
 * - Saves user data to `localStorage` for local development use.
 * - Includes developer helper `window.resetCampusbookUsers()` to reset stored users.
 *
 * Dynamic Behavior:
 * - Uses React state to track and validate input fields.
 * - Displays contextual error messages based on validation results.
 * - Redirects users programmatically to `/login` after successful signup.
 *
 * Used Utilities & Components:
 * - `CreateAccount()` → handles new user creation and validation logic.
 * - React Router’s `useNavigate()` → used for routing after signup.
 * - React-Bootstrap classes → used for layout and styling consistency.
 *
 * TODO:
 * - Connect to a backend API for real user registration and validation.
 * - Maybe Add success confirmation or email verification step.
 *
 * Notes:
 * - Only “student” and “faculty” roles can sign up; “admin” accounts are predefined.
 * - This page is public and not accessible when already logged in.
 * - Includes a small bug: “Last Name” field currently uses `firstName` as its value.
 */

import { useNavigate } from 'react-router-dom';
// React Router hook — lets you redirect users programmatically after signup.

import { useState } from 'react';
// React hook for managing local state (input fields, messages, etc.).

import { CreateAccount } from '../utils/users.ts';
// Function that handles account creation logic — it validates input, prevents duplicates, and saves users to localStorage.

// TypeScript setup — extend the global `Window` object to add a custom method
// By default, TypeScript doesn’t know about arbitrary new properties on `window`.
// This declares a new field `resetCampusbookUsers` so TS won’t complain later.
declare global {
  interface Window {
    resetCampusbookUsers: () => void;
  }
}

// Define a helper function and attach it to the browser’s global `window` object
// This lets developers type `resetCampusbookUsers()` in the browser console to clear user data.
window.resetCampusbookUsers = () => {
  try {
    // Delete the stored list of users in localStorage
    localStorage.removeItem('campusbook_users');
    console.log('Removed localStorage key: campusbook_users');
  } catch (e) {
    // Handles any storage access errors (e.g., if storage is blocked)
    console.warn('Failed to remove localStorage key', e);
  }

  // Reload the page so the default `users.json` data is loaded again
  window.location.reload();
};

// The actual SignUp component
export default function SignUp() {
  // ----------------------------
  // State hooks to store user input
  // ----------------------------
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState(''); // Role (student/faculty)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate(); // for page navigation

  // ----------------------------
  // Handle form submission
  // ----------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload on submit

    console.log(`Creating account for ${username} (${email}) as ${userType}`);

    // Call CreateAccount helper — returns a result object with .ok and .reason
    const res = await CreateAccount(
      firstName,
      lastName,
      username,
      email,
      password,
      confirmPassword,
      userType
    );

    // Handle different error responses based on `reason`
    if (!res.ok && res.reason === 'exists') {
      setErrorMessage('User already exists');
    } else if (!res.ok && res.reason === 'passMismatch') {
      setErrorMessage('Passwords do not match');
    } else if (!res.ok && res.reason === 'invalidEmail') {
      setErrorMessage('Please enter a valid email address');
    } else if (!res.ok && res.reason === 'emptyFields') {
      setErrorMessage('Please fill in all fields');
    } else if (!res.ok && res.reason === 'invalidRole') {
      setErrorMessage('Please select a valid role');
    } else if (res.ok) {
      // Account successfully created — redirect user to Login page
      console.log('Navigating to login page');
      navigate('/login');
    }
  };

  // ----------------------------
  // JSX Layout — the signup form UI
  // ----------------------------
  return (
    <div className="login-page bg-light">
      {/* Header section with logo and title */}
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-12 text-center mb-2 ">
          <div className="mt-2">
            {/* Bootstrap calendar icon for branding */}
            <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
          </div>
          <h2 className="fw-normal">CampusBook</h2>
          <p className="text-muted">Create your account right here!</p>
        </div>
      </div>

      {/* Card container for the registration form */}
      <div className="col-md-4 mx-auto border rounded">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            {/* Section title */}
            <h5 className="card-title">Register</h5>
            <p className="card-text text-muted">
              Please fill in the details below to create an account.
            </p>

            {/* Form starts */}
            <form onSubmit={handleSubmit}>
              {/* First Name */}
              <div className="mb-3">
                <label htmlFor="firstName" className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  id="username"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name"
                />
              </div>

              {/* Last Name */}
              <div className="mb-3">
                <label htmlFor="lastName" className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  id="username"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter your last name"
                />
              </div>

              {/* Username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control border-0 border-bottom"
                  id="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control border-0 border-bottom"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Choose a password"
                />
              </div>

              {/* Confirm Password */}
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="form-control border-0 border-bottom"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                />
              </div>

              {/* Role Selection */}
              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  I am
                </label>
                <select
                  id="role"
                  className="form-select border-0 border-bottom"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)}
                >
                  <option value="" disabled>
                    Please choose your role
                  </option>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                </select>
              </div>

              {/* Error Display */}
              {errorMessage && (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 mb-3"
                onClick={handleSubmit}
              >
                Create Account
              </button>

              {/* Login Redirect Link */}
              <div className="text-center">
                <p className="mb-0">
                  Already have an account?{' '}
                  <a href="/login" className="text-decoration-none">
                    Login here
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
