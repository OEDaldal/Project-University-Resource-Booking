// ----------------------------
// This is the main component that defines how the app navigates.
// It sets up routing — meaning it decides which page (component)
// should be displayed when the user visits a certain URL (like /login or /adminDash).
// ----------------------------

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// BrowserRouter: wraps the app and enables navigation between pages without refreshing.
// Routes: a container for all possible <Route> components.
// Route: defines a specific path (like "/login") and which component to show there.
// Navigate: used to redirect users to another route (for example, if they visit an invalid URL).

import Landing from './pages/Landing.tsx';
import Login from './pages/Login.tsx';
import SignUp from './pages/SignUp.tsx';
import AdminDash from './pages/AdminDash.tsx';
import UserDash from './pages/UserDash.tsx';
// These imports bring in the main page components.
// Each one represents a "screen" that users can navigate to.

import './App.css';
// 🎨 Imports  global styling for the app (extra design tweaks).

// ----------------------------
// MAIN APP COMPONENT
// ----------------------------
function App() {
  // The main component returned here defines the app’s navigation map.
  return (
    // Wrap everything in a Router to enable client-side navigation
    <Router>
      {/* Routes define what component to render for each URL path */}
      <Routes>
        {/* Landing page (root URL) */}
        <Route path="/" element={<Landing />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Sign-up page */}
        <Route path="/signup" element={<SignUp />} />

        {/* Admin dashboard (for admin users) */}
        <Route path="/adminDash" element={<AdminDash />} />

        {/* User dashboard (for regular users - Students or faculty) */}
        <Route path="/userDashboard" element={<UserDash />} />

        {/* Redirect all unknown routes back to home page */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

// Export so other files (like main.tsx) can use it
export default App;
