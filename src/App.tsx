// import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login.tsx';
import UserDash from './pages/UserDash.tsx';
import SignUp from './pages/SignUp.tsx';
import Landing from './pages/Landing.tsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect "/" to "/login"
        This means that the default page will be the login page, that will then direct to other places */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/landing" element={<Landing />} />

        {/* userDashboard route */}
        <Route path="/userDashboard" element={<UserDash />} />
      </Routes>
    </Router>
  );
}

export default App;
