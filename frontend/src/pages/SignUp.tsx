import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { USERS_KEY } from '../context/storageKeys';

// New field `resetCampusbookUsers` so TS won’t complain about typing
declare global {
  interface Window {
    resetCampusbookUsers: () => void;
  }
}

// Change: (window as any) not allowed in TS. Global field defined above is used to call window
// dev helper: reset the users localStorage key and reload the page
// Call from browser console: resetCampusbookUsers()
window.resetCampusbookUsers = () => {
  try {
    localStorage.removeItem(USERS_KEY); // Change: Fetching from centralized file storageKeys.ts
    console.log('Removed localStorage key: campusbook_users');
  } catch (e) {
    console.warn('Failed to remove localStorage key', e);
  }
  // reload so the app re-seeds from src/users.json
  window.location.reload();
};

// Update: Added first and Last requirement name for signup
export default function SignUp() {
  // Set page title on component mount
  useEffect(() => {
    document.title = 'Register | CampusBook';
  }, []);

  const [firstName, setFirstName] = useState(''); // Added first and Last name for signup
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState(''); // Role (student/faculty)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload on submit
    setErrorMessage('');

    console.log(`Creating account for ${username} (${email}) as ${userType}`);

    // Basic client-side checks before calling the backend
    if (
      !firstName ||
      !lastName ||
      !username ||
      !email ||
      !password ||
      !confirmPassword ||
      !userType
    ) {
      setErrorMessage('Please fill in all fields and select a role');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    try {
      // BACKEND CHANGE:
      // Instead of using CreateAccount (localStorage + users.json),
      // we send the signup data to /api/auth/signup on the backend.
      const response = await fetch('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // store auth cookie, even though we'll redirect to login after
        body: JSON.stringify({
          firstName,
          lastName,
          username,
          email,
          password,
          role: userType, // "student" | "faculty" | "admin"
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Map backend error codes to messages
        switch (data.error) {
          case 'user_exists':
            setErrorMessage('User with this username or email already exists');
            break;
          case 'invalid_role':
            setErrorMessage('Please select a valid role');
            break;
          case 'missing_fields':
            setErrorMessage('Please fill in all fields');
            break;
          default:
            setErrorMessage('Failed to create account. Please try again.');
        }
        return;
      }

      // Account successfully created — redirect user to Login page
      console.log('Account created successfully, navigating to login page');
      navigate('/login');
    } catch (err) {
      console.error('Signup error:', err);
      setErrorMessage('Network error. Please try again later.');
    }
  };

  return (
    <div className="login-page bg-light">
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-12 text-center mb-2 ">
          <div className="mt-2">
            <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
          </div>
          {/* Welcomeback doesnt make sense on sigup page.*/}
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
                  id="firstName"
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
                  id="lastName"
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
                  {/* Added default propmpt*/}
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
              {/* Removed onClick={handleSubmit} as the form already handles submission via onSubmit*/}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                {/* Submit Button */}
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
