import { useNavigate } from 'react-router-dom';


export default function Login() {
  return (
    <div className="login-page bg-light">
      <div className="row h-80 justify-content-center align-items-center">
        <div className="col-12 text-center mb-4">
          <div className="mb-1">

            {/* Calendar icon */}
            <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
          </div>
          <h2 className="fw-normal">Welcome Back</h2>
          <p className="text-muted">Sign in to your CampusBook account</p>
        </div>
      </div>
      <div className="col-md-4 mx-auto">
        <div className="card shadow-sm">
          <div className="card-body p-">


            {/* username */}
            <form>
              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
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
