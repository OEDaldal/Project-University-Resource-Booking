import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { IS_LOGGED_IN_KEY, USERNAME_KEY, USER_TYPE_KEY } from '../context/storageKeys';

export default function Login() {
  // Set page title on component mount
  useEffect(() => {
    document.title = 'Login | CampusBook';
  }, []);

  // Storing user input for login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate(); // Redirect users after successful login

  // handleSubmit takes e, the event object
  // e is used to prevent default behavior of the form submission
  // username, password, and type are taken from the state variables declared above
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent the form from refreshing the page

    setErrorMessage('');

    // Basic client-side validation before hitting the backend
    if (!username || !password || !userType) {
      setErrorMessage('Please fill in all fields and select your role');
      return;
    }

    try {
      // BACKEND CHANGE:
      // Instead of calling verifyCredentials (localStorage-based),
      // we now call the real backend /api/auth/login endpoint.
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // credentials: 'include' ensures the JWT cookie from the server
        // is stored in the browser and sent on future requests.
        credentials: 'include',
        body: JSON.stringify({
          username,
          password,
          role: userType, // "student" | "faculty" | "admin"
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Map backend error codes to user-friendly messages
        switch (data.error) {
          case 'missing_fields':
            setErrorMessage('Please fill in all fields');
            break;
          case 'invalid_credentials':
            setErrorMessage('Incorrect username or password');
            break;
          case 'role_mismatch':
            setErrorMessage('Incorrect role selected for this account');
            break;
          default:
            setErrorMessage('Login failed. Please try again.');
        }
        return;
      }

      // If we reach here, login was successful and the backend
      // has set the auth cookie (campusbook_token).
      const user = data.user;

      // We still store basic session info in localStorage so the rest of the
      // existing frontend can keep working as before.
      localStorage.setItem(IS_LOGGED_IN_KEY, 'true');
      localStorage.setItem(USERNAME_KEY, user.username);
      localStorage.setItem(USER_TYPE_KEY, user.role);

      // Navigate based on role, same as before.
      if (user.role === 'admin') {
        navigate('/adminDash');
      } else {
        navigate('/userDashboard', { state: { username: user.username } });
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage('Network error. Please try again later.');
    }
  };

  return (
    <div className="login-page">
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-12 text-center mb-4">
          <div className="mb-3">
            {/* Calendar icon */}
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
                  value={username} // set the value of the input to the username state
                  onChange={(e) => setUsername(e.target.value)} // Updates username state on input change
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
                  value={password} // set the value of the input to the password state
                  onChange={(e) => setPassword(e.target.value)} // Updates password state on input change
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
                  {/* Change: Select your role option disabled*/}
                  <option value="" disabled>
                    Select your role
                  </option>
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
