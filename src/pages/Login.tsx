import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { verifyCredentials } from '../utils/users.ts';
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
    e.preventDefault(); // Prevents the form from refreshing the page (default browser behavior)

    // Calls the verifyCredentials function to check username/password/role validity
    const res = await verifyCredentials(username, password, userType);
    const isAuthenticated = res.ok; // Boolean flag from the result object

    // If authentication fails — handle different failure reasons
    if (!isAuthenticated) {
      switch (res.reason) {
        case 'no_user':
          setErrorMessage('User not found');
          break;
        case 'bad_pass':
          setErrorMessage('Incorrect password');
          break;
        case 'bad_role':
          setErrorMessage('Incorrect role selected');
          break;
        default:
          setErrorMessage('Authentication failed');
      }
      return; // Stop execution — don’t continue to login success part
    }

    // Change: if(!isAuthenticated) check removed.
    // isAuthenticated will always be true at this point as would have returned in the previous block if it wasnt

    // If login is successful, store session info in localStorage
    // This is a simplified way of remembering who is logged in
    localStorage.setItem(IS_LOGGED_IN_KEY, 'true');
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(USER_TYPE_KEY, userType);

    // Change: Added navigation to relative Dash depending on user typre
    if (userType === 'admin') {
      navigate('/adminDash'); // Go to admin dashboard
    } else {
      // For student or faculty
      navigate('/userDashboard', { state: { username } }); // Pass username through route state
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
