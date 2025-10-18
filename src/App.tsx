// import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login.tsx';
import UserDash from './pages/UserDash.tsx';
import SignUp from './pages/SignUp.tsx';
import Landing from './pages/Landing.tsx';
import AdminDash from './pages/AdminDash';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect "/" to "/landing"
        This means that the default page will be the landing page, that will then direct to other places */}
        <Route path="/" element={<Navigate to="/landing" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/landing" element={<Landing />} />

        <Route path="/userDashboard" element={<UserDash />} />

        <Route path="/AdminDash" element={<AdminDash />} />
      </Routes>
    </Router>
  );
}

export default App;
