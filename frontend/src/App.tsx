import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.tsx';
import Login from './pages/Login.tsx';
import SignUp from './pages/SignUp.tsx';
import AdminDash from './pages/AdminDash.tsx';
import UserDash from './pages/UserDash.tsx';
import './App.css';
import UserSettings from './pages/UserSettings.tsx';

function App() {
  return (
    <Router>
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

        <Route path="/settings" element={<UserSettings />} />

        {/* Redirect all unknown routes back to home page */}
        <Route path="*" element={<Navigate to="/" />} />


      </Routes>
    </Router>
  );
}

export default App;
