/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import SettingsItem from '../components/Settings/SettingsItem';
import { useNavigate } from 'react-router-dom';
import { api } from '../api'; // ✅ use backend instead of localStorage

const UserSettings = () => {
  // Set page title
  useEffect(() => {
    document.title = 'Settings | CampusBook';
  }, []);

  const navigate = useNavigate();

  // ------------------ STATE ------------------
  const [loading, setLoading] = useState(true);
  const [initialUser, setInitialUser] = useState<any>(null);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const [password, setPassword] = useState(''); // entered password for verification
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // ------------------ LOAD USER FROM BACKEND ------------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.getCurrentUser();
        setInitialUser(res.user);

        // Pre-fill form
        setUsername(res.user.username || '');
        setEmail(res.user.email || '');
        setFirstName(res.user.firstName || '');
        setLastName(res.user.lastName || '');
      } catch (err: any) {
        console.error('Failed to load user', err);
        setErrorMessage('Could not load user profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Wait for backend
  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }
  if (!initialUser) {
    return <div className="text-center mt-5">User not found.</div>;
  }

  // ------------------ FORM FIELDS ------------------
  const items = [
    { label: 'First name', value: firstName, key: 'firstName', setValue: setFirstName },
    { label: 'Last name', value: lastName, key: 'lastName', setValue: setLastName },
    { label: 'Username', value: username, key: 'username', setValue: setUsername },
    { label: 'Email', value: email, key: 'email', setValue: setEmail },
  ];

  // ------------------ HANDLE SAVE ------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // Require password verification
    if (!password.trim()) {
      setErrorMessage('Please enter your current password.');
      return;
    }

    try {
      // ---------- 1. Verify password ----------
      const verifyRes = await api.verifyPassword(password);
      if (!verifyRes.ok) {
        setErrorMessage('Incorrect password');
        return;
      }

      // ---------- 2. Validate input ----------
      const newUsername = username.trim();
      const newEmail = email.trim();

      if (!newUsername) {
        setErrorMessage('Username cannot be empty.');
        return;
      }
      if (newEmail && !/\S+@\S+\.\S+/.test(newEmail)) {
        setErrorMessage('Invalid email format.');
        return;
      }

      // ---------- 3. Send update to backend ----------
      const updateRes = await api.updateCurrentUser({
        username: newUsername,
        email: newEmail,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });

      setSuccessMessage('Changes saved successfully!');
      setInitialUser(updateRes.user);
    } catch (err: any) {
      console.error('Failed to update profile', err);
      setErrorMessage(err.message ?? 'Failed to update profile.');
    }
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
                <i
                  className="bi bi-arrow-left"
                  style={{ fontSize: '1.5rem', color: 'var(--bs-primary)' }}
                />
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

              {/* Password (required for verification) */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Verify Password
                </label>
                <input
                  type="password"
                  className="form-control border-0 border-bottom"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your current password"
                  required
                />
              </div>

              {/* Error */}
              {errorMessage && (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              )}

              {/* Success */}
              {successMessage && (
                <div className="alert alert-success" role="alert">
                  {successMessage}
                </div>
              )}

              {/* Save */}
              <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
