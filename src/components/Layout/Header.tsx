// There should be a home page logo to link to the home page
// Should state the name of the user logged in
// A logout button should be present on all pages except the login and signup pages
// A place which indicates the student/admin role of the user

import React, { useEffect } from 'react';
import { Container, Navbar as BootstrapNavbar, Nav, Button, Badge } from 'react-bootstrap';

const Navbar = () => {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false); // create variable to track if user is logged in set to false
    const [username, setUsername] = React.useState(''); // create variable to store username
    const [userType, setUserType] = React.useState(''); // create variable to store user type (student or admin)


    // code here is ran once when the component is initially rendered (mounted)
    // it checks if the user is logged in by looking at localStorage
    // this can't be done outside of this function because setting the state variable
    // will cause an infinite loop of re-renders (because setting state causes a re-render)
    useEffect(() => {
        const authStatus = localStorage.getItem('isLoggedIn') === 'true'; // get isLoggedIn from localStorage and convert to boolean
        setIsLoggedIn(authStatus);

        if (authStatus) { // if the user is logged in, get the username and userType from localStorage
            // provide default values in case localStorage is empty for some reason
            const storedUsername = localStorage.getItem('username') || 'user';
            const storedUserType = localStorage.getItem('userType') || 'Student';
            setUsername(storedUsername);
            setUserType(storedUserType);
        }

    }, []);

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        localStorage.removeItem('userType');
        setIsLoggedIn(false);
        setUsername('');
        setUserType('');
        window.location.href = '/login'; // redirect to login page
    };

    return (
        <BootstrapNavbar bg="light" expand="lg" className="shadow-sm">
            <Container fluid>
                {/* Logo and User Info Section */}
                <BootstrapNavbar.Brand href="/" className="p-0">
                    <div className="d-flex align-items-center">
                        {/* Logo Container */}
                        <div className="d-flex align-items-center" style={{ minWidth: '3rem' }}>
                            <i className="bi bi-calendar3" style={{
                                fontSize: '2rem',
                                color: '#003366'
                            }}></i>
                        </div>

                        {/* Text Container */}
                        <div className="ms-2 d-flex flex-column primary">
                            <span style={{
                                fontSize: '1.2rem',
                                fontWeight: 'bold',
                                color: 'var(--bs-primary)'
                            }}>
                                CampusBook
                            </span>
                            {isLoggedIn && (
                                <small className="text-muted" style={{ fontSize: '0.8rem' }}>
                                    Welcome, {username}
                                </small>
                            )}
                        </div>
                    </div>
                </BootstrapNavbar.Brand>

                {/* Right-aligned buttons */}
                <BootstrapNavbar.Collapse className="justify-content-end">
                    <Nav>
                        {!isLoggedIn ? (
                            <>
                                <Button
                                    variant="outline-primary"
                                    className="me-2"
                                    href="/login"
                                >
                                    Log in
                                </Button>
                                <Button
                                    variant="primary"
                                    href="/signup"
                                >
                                    Get Started
                                </Button>
                            </>
                        ) : (
                            <div className="d-flex align-items-center">
                                {/* User Type Pill Badge */}
                                <Badge
                                    bg="secondary"
                                    className="me-3"
                                    style={{
                                        fontSize: '0.8em',
                                        padding: '0.3em 0.8em 0.5em 0.8em',
                                        borderRadius: '1rem'
                                    }}
                                >
                                    {userType}
                                </Badge>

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
                </BootstrapNavbar.Collapse>
            </Container>
        </BootstrapNavbar>
    );

}

export { Navbar };