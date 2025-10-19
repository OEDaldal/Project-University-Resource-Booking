/**
 * Login Page
 * ---------------------------------------------
 * Overview:
 * The authentication page for all user roles (students, faculty, and admins).
 * Allows users to log in using stored credentials and redirects them to
 * the appropriate dashboard based on their role.
 *
 * Functionality:
 * - Validates credentials using `verifyCredentials()` from utils/users.ts.
 * - Displays contextual error messages for incorrect credentials or roles.
 * - On successful login:
 *   - Stores session data (`isLoggedIn`, `userType`, `username`) in localStorage.
 *   - Redirects users to `/adminDash` (for admins) or `/userDashboard` (for students/faculty).
 *
 * Dynamic Behavior:
 * - Uses React state to track form input values, selected role, and error feedback.
 * - Navigates programmatically using React Router’s `useNavigate()` hook.
 * - Login outcome (success or failure) updates the UI dynamically.
 *
 * Used Utilities & Components:
 * - `verifyCredentials()` → handles user validation logic.
 * - React-Bootstrap classes → used for layout and styling.
 *
 * TODO:
 * - Implement "Forgot Password" feature.
 * - Integrate with a backend authentication API.
 *
 * Notes:
 * - This page is publicly accessible and acts as a gateway to all role-based dashboards.
 * - Session persistence is handled client-side via localStorage.
 */

import { useNavigate } from 'react-router-dom';
// React Router hook that lets you move between pages programmatically (e.g., after successful login).

import { useState } from 'react';
// React hook for managing component state (like input values, error messages, etc.).

import { verifyCredentials } from '../utils/users.ts';
// A helper function that checks if the username, password, and role match a stored user in users.ts.

// This component renders the login page and handles login logic.
export default function Login() {
  // ----------------------------
  // State variables — store user input and messages
  // ----------------------------
  const [username, setUsername] = useState(''); // Stores what user types in the username field
  const [password, setPassword] = useState(''); // Stores password input
  const [userType, setUserType] = useState(''); // Stores selected role (student/faculty/admin)
  const [errorMessage, setErrorMessage] = useState(''); // Stores error message if login fails

  const navigate = useNavigate(); //  Used to redirect users after successful login

  // ----------------------------
  // handleSubmit(): runs when the user submits the login form
  // ----------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the form from refreshing the page (default browser behavior)

    // Calls the verifyCredentials function to check username/password/role validity
    const res = await verifyCredentials(username, password, userType);
    const isAuthenticated = res.ok; // Boolean flag from the result object

    // If authentication fails — handle different failure reasons
    if (!isAuthenticated) {
      switch (res.reason) {
        case 'no_user':
          setErrorMessage('User not found'); // Username doesn’t exist
          break;
        case 'bad_pass':
          setErrorMessage('Incorrect password'); // Wrong password
          break;
        case 'bad_role':
          setErrorMessage('Incorrect role selected'); // Role doesn’t match saved user type
          break;
        default:
          setErrorMessage('Authentication failed'); // Fallback for unexpected errors
      }
      return; // Stop execution — don’t continue to login success part
    }

    // If login is successful, store session info in localStorage
    // This is a simplified way of remembering who is logged in
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userType', userType);
    localStorage.setItem('username', username);

    // Redirect based on user role
    if (userType === 'admin') {
      navigate('/adminDash'); // Go to admin dashboard
    } else {
      // For student or faculty
      navigate('/userDashboard', { state: { username } }); // Pass username through route state
    }
  };

  // ----------------------------
  // UI layout for the login page
  // ----------------------------
  return (
    <div className="login-page">
      {/* Top header section with logo and title */}
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-12 text-center mb-4">
          <div className="mb-3">
            {/* Calendar icon (Bootstrap Icon) */}
            <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
          </div>
          <h2 className="fw-normal">Welcome Back</h2>
          <p className="text-muted">Sign in to your CampusBook account</p>
        </div>
      </div>

      {/* Main card container */}
      <div className="col-md-4 mx-auto">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            {/* Form for login */}
            <form onSubmit={handleSubmit}>
              {/* Username input */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  id="username"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)} // Updates username state as user types
                  placeholder="Enter your username"
                />
              </div>

              {/* Password input */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} // Updates password state
                  placeholder="Enter your password"
                />
              </div>

              {/* Role selection dropdown */}
              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  Role
                </label>
                <select
                  id="role"
                  className="form-select"
                  value={userType}
                  onChange={(e) => setUserType(e.target.value)} // Updates role selection
                >
                  <option value="">Select your role</option>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Display error message if login fails */}
              {errorMessage && (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              )}

              {/* Submit button */}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                Sign In
              </button>

              {/* Signup link for users without an account */}
              <div className="text-center">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <a href="/signup" className="text-decoration-none">
                    Register here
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
