import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { sha256Hash } from '../utils/crypto.ts';
import { loadUsers, saveUsers } from '../utils/users.ts';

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

async function CreateAccount(username: string, password: string){

    // normalize username to avoid case sensitivity and leading/trailing spaces
    const normalized = username.trim().toLowerCase();

    const users = loadUsers();

    // check if user already exists
    // this is done by using the same method on the users array
    // the same method returns true if any element in the array satisfies the provided testing function
    // in this case, we check if any user's username (converted to lowercase) matches the normalized username
    if (users.some(u => u.username.toLowerCase() === normalized)) {
        return { ok: false, reason: 'exists'};
    }

    const hashed = await sha256Hash(password);
    users.push({ username: normalized, password: hashed });
    saveUsers(users);
    return { ok: true  };
}

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  // function handleSubmit takes in e which is the event object
  // the e is only used to prevent the default behavior of the form submission
  // the usernname and password are taken from the state variables declared above
  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault(); //prevents the page from reloading on submit 

    const match = password === confirmPassword;
    console.log("Passwords match:", match);
    
    // if passwords do not match, set error message and return
    if (!match) {
        setErrorMessage("Passwords do not match");
        return;
    }

    // use the create account function to create a new account
    // returns a result object with ok and reason
    const res = await CreateAccount(username, password);

    if (!res.ok && res.reason === 'exists') {
        // user already exists
        setErrorMessage('User already exists');
    } else if (res.ok) {
        // result was ok from the create account function
        // redirect to login page
        console.log("Navigating to login page");
        navigate('/login');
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
          <p className="text-muted">Create your CampusBook account here!</p>
        </div>
      </div>
      <div className="col-md-4 mx-auto">
        <div className="card shadow-sm">
          <div className="card-body p-4">

            <form onSubmit={handleSubmit}>
            {/* username */}
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
                  value={username} // set the value of the input to the username state
                  onChange={(e) => setUsername(e.target.value)} // update the username state on input change
                  placeholder="Enter your username"
                />
              </div>

              {/* password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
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
                  className="form-control"
                  id="confirmPassword"
                  value={confirmPassword} // set the value of the input to the confirmPassword state
                  onChange={(e) => setConfirmPassword(e.target.value)} // update the confirmPassword state on input change
                  placeholder="Confirm your password"
                />
              </div>

              {/* Error message */}
                {errorMessage && (
                    <div className="alert alert-danger" role="alert">
                    {errorMessage}
                    </div>
                )}

              {/* sign Up Button */}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                Create Account
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
