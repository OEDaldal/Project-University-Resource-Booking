// Global navigation bar for authenticated and unauthenticated users.
// Update:
// -Styling has been restored to previous look
// React.useState and useEffect were previously used to track login status
// This version reads login info directly from local storage
// There is no need for state variables or useEffect()
// Values directly read from localStorage synchronously.

import { useNavigate } from 'react-router-dom';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { IS_LOGGED_IN_KEY, USER_TYPE_KEY, USERNAME_KEY } from '../../context/storageKeys';

// Update:
// Function is now called Header
// Component represents the header of all pages except login and signup
export function Header() {
    // Changed from window.location.href = '/login'
    // TO: Hook to navigate programmatically to different routes
    // Improved user experience, consistent with modern React Router practices.
    const navigate = useNavigate();

    // Retrieve user session info from localStorage
    const isLoggedIn = localStorage.getItem(IS_LOGGED_IN_KEY) === 'true'; // true if user is authenticated
    const userType = localStorage.getItem(USER_TYPE_KEY); // "admin", "student", or "faculty"

    // Update:
    // Simplified logout logic by using navigate('/')
    // Clears session and returns to landing page
    const handleLogout = () => {
        localStorage.removeItem(IS_LOGGED_IN_KEY);
        localStorage.removeItem(USER_TYPE_KEY);
        localStorage.removeItem(USERNAME_KEY);
        navigate('/'); // Go back to landing page
    };

    // Update:
    // Handles click on the logo text function has been removed as we can just use onClick={() => navigate('/')}

    return (
        <Navbar bg="light" expand="lg" className="shadow-sm fixed-top">
            <Container fluid>
                {/* Logo or brand name — clickable */}
                <Navbar.Brand onClick={() => navigate('/')} className="p-0" style={{ cursor: 'pointer' }}>
                    <div className="d-flex align-items-center">
                        {/* Logo Container */}
                        <div className="d-flex align-items-center" style={{ minWidth: '3rem' }}>
                            <i className="bi bi-calendar3" style={{ fontSize: '2rem', color: '#003366' }}></i>
                        </div>

                        {/* Text Container */}
                        <div className="ms-2 d-flex flex-column">
                            <span
                                style={{
                                    fontSize: '1.2rem',
                                    fontWeight: 'bold',
                                    color: 'var(--bs-primary)',
                                }}
                            >
                                CampusBook
                            </span>

                            {isLoggedIn && (
                                <small className="text-muted" style={{ fontSize: '0.8rem' }}>
                                    Welcome, {localStorage.getItem(USERNAME_KEY) || 'User'}
                                </small>
                            )}
                        </div>
                    </div>
                </Navbar.Brand>

                {/* Right-aligned buttons */}
                <Nav className="ms-auto align-items-center">
                    {!isLoggedIn ? (
                        <>
                            <Button variant="outline-primary" className="me-2" onClick={() => navigate('/login')}>
                                Log in
                            </Button>
                            <Button variant="primary" onClick={() => navigate('/signup')}>
                                Get Started
                            </Button>
                        </>
                    ) : (
                        <div className="d-flex align-items-center">
                            {/* User Type Badge */}
                            <span
                                className="badge bg-secondary me-3"
                                style={{
                                    fontSize: '0.8em',
                                    padding: '0.3em 0.8em 0.5em 0.8em',
                                    borderRadius: '1rem',
                                    cursor: 'pointer',
                                }}
                                onClick={() => navigate('/settings')}

                            >
                                {userType || 'User'}
                            </span>

                            <Button
                                variant="outline-secondary"
                                onClick={handleLogout}
                                className="d-flex align-items-center small py-1 px-2"
                            >
                                <i className="bi bi-box-arrow-right me-1"></i> Logout
                            </Button>
                        </div>
                    )}
                </Nav>
            </Container>
        </Navbar>
    );
}

export default Header;
