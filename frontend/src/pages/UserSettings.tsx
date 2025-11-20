import React, { useEffect } from 'react';
import SettingsItem from "../components/Settings/SettingsItem";
import { verifyCredentials } from '../utils/users';
import { useNavigate } from 'react-router-dom';
import { USERS_KEY, USERNAME_KEY } from '../context/storageKeys';

const UserSettings = () => {

  // Set page title on component mount
  useEffect(() => {
    document.title = 'Settings | CampusBook';
  }, []);

    const navigate = useNavigate();

    const originalUsername = localStorage.getItem(USERNAME_KEY) || '';

    // initialize state from storage inside lazy initializers so hooks run unconditionally
    const [username, setUsername] = React.useState(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const u = users.find((x: any) => x.username === originalUsername);
        return u?.username ?? '';
    });
    const [email, setEmail] = React.useState(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const u = users.find((x: any) => x.username === originalUsername);
        return u?.email ?? '';
    });
    const [firstName, setFirstName] = React.useState(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const u = users.find((x: any) => x.username === originalUsername);
        return u?.firstName ?? '';
    });
    const [lastName, setLastName] = React.useState(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const u = users.find((x: any) => x.username === originalUsername);
        return u?.lastName ?? '';
    });

    const [password, setPassword] = React.useState('');
    const [errorMessage, setErrorMessage] = React.useState('');
    const [successMessage, setSuccessMessage] = React.useState('');

    // find the current user object for read-only checks
    const currentUser = React.useMemo(() => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        return users.find((x: any) => x.username === originalUsername) ?? null;
    }, [originalUsername]);

    if (!currentUser) {
        return <div>User not found</div>;
    }

    const items = [
        { label: 'First name', value: firstName, key: 'firstName', setValue: setFirstName },
        { label: 'Last name', value: lastName, key: 'lastName', setValue: setLastName },
        { label: 'Username', value: username, key: 'username', setValue: setUsername },
        { label: 'Email', value: email ?? '', key: 'email', setValue: setEmail },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        // verify using the original username (user must supply current password)
        const res = await verifyCredentials(originalUsername, password, currentUser.role || '');
        const ok = typeof res === 'boolean' ? res : Boolean((res as any).ok);
        if (!ok) {
            setErrorMessage('Incorrect password');
            return;
        }

        // validation
        const newUsername = username.trim();
        const newEmail = email?.trim() ?? '';
        const newFirst = firstName?.trim() ?? '';
        const newLast = lastName?.trim() ?? '';

        if (!newUsername) {
            setErrorMessage('Username cannot be empty');
            return;
        }
        if (newEmail && !/\S+@\S+\.\S+/.test(newEmail)) {
            setErrorMessage('Invalid email format');
            return;
        }

        // load users and check for username collision
        const users: any[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const usernameTaken = users.some(u => u.username.toLowerCase() === newUsername.toLowerCase() && u.username !== originalUsername);
        if (usernameTaken) {
            setErrorMessage('Username already taken');
            return;
        }

        // update the users array, preserve password unless you add change-password flow
        const updatedUsers = users.map(u => {
            if (u.username === originalUsername) {
                return {
                    ...u,
                    username: newUsername,
                    email: newEmail,
                    firstName: newFirst,
                    lastName: newLast,
                    password: u.password,
                    role: u.role,
                };
            }
            return u;
        });

        localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
        localStorage.setItem(USERNAME_KEY, newUsername); // canonical current user key

        setSuccessMessage('Changes saved successfully!');
    };

    return (
        <div className="login-page bg-light">
            <div className="row h-100 justify-content-center align-items-center">
                <div className="col-12 text-center mb-2">
                    <div className="mt-2">
                        <i className="bi bi-calendar3" style={{ fontSize: '3rem', color: '#003366' }}></i>
                    </div>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--bs-primary)' }}>
                        CampusBook
                    </span>
                </div>
            </div>

            <div className="col-md-4 mx-auto border rounded">
                <div className="card shadow-sm">
                    <div className="card-body p-4 pt-3">
                        {/* Back arrow */}
                        <div className="m-0">
                            <button
                                type="button"
                                className="btn btn-link p-0"
                                aria-label="Back"
                                onClick={() => navigate(-1)}
                                style={{ textDecoration: 'none' }}
                            >
                                <i className="bi bi-arrow-left" style={{ fontSize: '1.5rem', color: 'var(--bs-primary)' }} />
                            </button>
                        </div>

                        <h5 className="card-title text-center p-2 mb-4">Change Account Details</h5>

                        <form onSubmit={handleSubmit}>
                            {items.map((item) => (
                                <SettingsItem
                                    key={item.key}
                                    label={item.label}
                                    value={item.value}
                                    onChange={(newValue) => item.setValue(newValue)}
                                />
                            ))}

                            {/* Password */}
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control border-0 border-bottom"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter Your Password"
                                />
                            </div>

                            {/* Error message */}
                            {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}

                            {/* Success message */}
                            {successMessage && <div className="alert alert-success" role="alert">{successMessage}</div>}

                            {/* Save Changes */}
                            <button type="submit" className="btn btn-primary w-100 py-2 mb-3">Save Changes</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserSettings;