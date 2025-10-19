/**
 * Header Component
 * - Defines the top navigation bar that appears across the entire app.
 * - Dynamically changes its buttons and behavior based on user login status and role.
 *
 * Dynamic Behavior:
 * - Reads authentication info from localStorage (`isLoggedIn`, `userType`, `username`).
 * - Displays:
 *    → “Login” / “Sign Up” buttons when the user is not logged in.
 *    → “Dashboard” + “Logout” buttons when logged in.
 *    → Routes user to Admin or User dashboard depending on their `userType`.
 *
 * Used in:
 *  - Landing page (as the main site header)
 *  - AdminDash and UserDash pages (stays visible for navigation consistency)
 *
 * Notes:
 * - Uses React-Bootstrap components for responsive layout.
 * - Fixed to the top of the viewport using `fixed-top` for global presence.
 * - Logout clears user session data and redirects to the homepage.
 */

import { useNavigate } from 'react-router-dom';
// React Router hook that allows programmatic navigation between routes.

import { Navbar, Container, Nav, Button } from 'react-bootstrap';
// React-Bootstrap UI components for a responsive, styled header.

/**
 * Main Header component — defines the app-wide navigation bar.
 */
export function Header() {
  // Hook to navigate programmatically to different routes
  const navigate = useNavigate();

  // Retrieve user session info from localStorage
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'; // true if user is authenticated
  const userType = localStorage.getItem('userType'); // e.g., "admin", "student", or "faculty"

  /**
   * Logs out the current user:
   * - Clears authentication info from localStorage
   * - Redirects to the homepage
   */
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userType');
    localStorage.removeItem('username');
    navigate('/'); // Go back to landing page
  };

  /**
   * Handles click on the logo text ("CampusBook")
   * Always routes back to the homepage.
   */
  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm fixed-top">
      <Container>
        {/* Logo or brand name — clickable */}
        <Navbar.Brand
          onClick={handleLogoClick}
          style={{
            cursor: 'pointer',
            fontWeight: 600,
            color: '#003366',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          {/* 🗓️ Calendar Icon (Bootstrap Icon) */}
          <i className="bi bi-calendar3" style={{ fontSize: '1.5rem', color: '#003366' }}></i>
          {/* Brand Text */}
          CampusBook
        </Navbar.Brand>

        {/* Hamburger toggle button (for mobile devices) */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Collapsible area for nav buttons */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {!isLoggedIn ? (
              <>
                <Button
                  variant="outline-primary"
                  className="me-2"
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
                <Button variant="primary" onClick={() => navigate('/signup')}>
                  Sign Up
                </Button>
              </>
            ) : (
              <>
                {userType === 'admin' ? (
                  <Button
                    variant="outline-dark"
                    className="me-2"
                    onClick={() => navigate('/adminDash')}
                  >
                    Admin Dashboard
                  </Button>
                ) : (
                  <Button
                    variant="outline-dark"
                    className="me-2"
                    onClick={() => navigate('/userDashboard')}
                  >
                    My Dashboard
                  </Button>
                )}

                <Button variant="danger" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
