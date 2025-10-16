import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CreateAccount } from '../utils/users.ts';

// dev helper: reset the users localStorage key and reload the page.
// call from browser console: resetCampusbookUsers()
(window as any).resetCampusbookUsers = () => {
  try {
    localStorage.removeItem('campusbook_users')
    console.log('Removed localStorage key: campusbook_users')
  } catch (e) {
    console.warn('Failed to remove localStorage key', e)
  }
  // reload so the app re-seeds from src/users.json
  window.location.reload()
}


export default function SignUp() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState(''); // create variable to store user type (student or admin)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  // function handleSubmit takes in e which is the event object
  // the e is only used to prevent the default behavior of the form submission
  // the usernname and password are taken from the state variables declared above
  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault(); //prevents the page from reloading on submit 

    console.log(`Creating account for ${username} (${email}) as ${userType}`);

    // use the create account function to create a new account
    // returns a result object with ok and reason
    const res = await CreateAccount(username, email, password, confirmPassword, userType || 'student');

    if (!res.ok && res.reason === 'exists') {
      // user already exists
      setErrorMessage('User already exists');
    } else if (!res.ok && res.reason === 'passMismatch') {
      // passwords do not match
      setErrorMessage('Passwords do not match');
    } else if (!res.ok && res.reason === 'invalidEmail') {
      // invalid email format
      setErrorMessage('Please enter a valid email address');
    } else if (!res.ok && res.reason === 'emptyFields') {
      // one or more fields are empty
      setErrorMessage('Please fill in all fields');
    } else if (!res.ok && res.reason === 'invalidRole') {
      // invalid role selected
      setErrorMessage('Please select a valid role');
    } else if (res.ok) {
      // result was ok from the create account function
      // redirect to login page
      console.log("Navigating to login page");
      navigate('/login');
    }
  };

  return (
    <div className="login-page bg-light">
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-12 text-center mb-2 ">
          <div className="mt-2">

            {/* Calendar icon */}
            <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
          </div>
          <h2 className="fw-normal">Welcome Back</h2>
          <p className="text-muted">Create your CampusBook account here!</p>
        </div>
      </div>
      <div className="col-md-4 mx-auto border rounded">
        <div className="card shadow-sm">
          <div className="card-body p-4">

            {/* title */}
            <h5 className="card-title">Register</h5>
            <p className="card-text text-muted">Please fill in the details below to create an account.</p>

            <form onSubmit={handleSubmit}>
              {/* username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control border-0 border-bottom"
                  id="username"
                  value={username} // set the value of the input to the username state
                  onChange={(e) => setUsername(e.target.value)} // update the username state on input change
                  placeholder="Enter your username"
                />
              </div>

              {/* email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control border-0 border-bottom"
                  id="email"
                  placeholder="student@university.edu"
                  value={email} // set the value of the input to the email state
                  onChange={(e) => setEmail(e.target.value)} // update the email state on input change
                />
              </div>

              {/* password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control border-0 border-bottom"
                  id="password"
                  value={password} // set the value of the input to the password state
                  onChange={(e) => setPassword(e.target.value)} // update the password state on input change
                  placeholder="Enter your password"
                />
              </div>

              {/* confirm password */}
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="form-control border-0 border-bottom"
                  id="confirmPassword"
                  value={confirmPassword} // set the value of the input to the confirmPassword state
                  onChange={(e) => setConfirmPassword(e.target.value)} // update the confirmPassword state on input change
                  placeholder="Confirm your password"
                />
              </div>

              {/* dropdown faculty/ student*/}
              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  I am
                </label>
                <select id="role" className="form-select border-0 border-bottom" value={userType} onChange={(e) => setUserType(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                </select>
              </div>

              {/* Error message */}
              {errorMessage && (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              )}

              {/* sign Up Button */}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3" onClick={handleSubmit}>
                Create Account
              </button>

              {/* Login Link */}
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
