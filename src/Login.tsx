import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import users from './users.json';

// helper function to hash a string using SHA-256
async function sha256Hash(message: string) {
  const textEncoder = new TextEncoder();
  const data = textEncoder.encode(message); // Encode the string into a Uint8Array

  const hashBuffer = await crypto.subtle.digest('SHA-256', data); // Hash the data

  const hashArray = Array.from(new Uint8Array(hashBuffer)); // Convert buffer to byte array
  const hexHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join(''); // Convert bytes to hex string

  return hexHash;
}

async function authenticate(username: string, password: string){
  const user = users.users.find(u => u.username === username);
  if (user) {
    const hashedInputPassword = await sha256Hash(password);
    return user.password === hashedInputPassword; // Compare hashed passwords
  }
  return false;
}

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // function handleSubmit takes in e which is the event object
  // the e is only used to prevent the default behavior of the form submission
  // the usernname and password are taken from the state variables declared above
  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault(); //prevents the page from reloading on submit 

    // use the authenticate function to check if the username and password are correct
    // returns boolean
    const isAuthenticated = await authenticate(username, password);

    if (isAuthenticated) {
      // redirect to dashboard on successful login
      // you may notice the path is /dashboard but the component is UserDash
      // this is because in App.tsx we defined the route path as /dashboard and the component to render as UserDash
      navigate('/dashboard'); 
    }
    else {
      // pass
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

              {/* dropdown */}
              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  Role
                </label>
                <select id="role" className="form-select">
                  <option value="">Select your role</option>
                  <option value="student">Student</option>
                  <option value="staff">Admin</option>
                </select>
              </div>

              {/* Sign In Button */}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                Sign In
              </button>

              {/* Register Link */}
              <div className="text-center">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <a href="#" className="text-decoration-none">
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
