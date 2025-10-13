import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './Login.tsx';
import UserDash from './UserDash.tsx';
import SignUp from './SignUp.tsx';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect "/" to "/login"
        This means that the default page will be the login page, that will then direct to other places */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignUp />} />

        {/* dashboard route */}
        <Route path="/dashboard" element={<UserDash />} />
      </Routes>
    </Router>
  );
}

export default App;
