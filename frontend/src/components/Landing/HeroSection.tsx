// Main banner section of the landing page that introduces the platform

import React from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { IS_LOGGED_IN_KEY, USER_TYPE_KEY } from '../../context/storageKeys';

// React Functional Component (React.FC).
// Defines the large "hero" banner at the top of the landing page.
const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem(IS_LOGGED_IN_KEY) === 'true';
  const userType = localStorage.getItem(USER_TYPE_KEY);

  const handleButtonClick = () => {
    if (isLoggedIn) {
      if (userType === 'admin') {
        navigate('/adminDash');
      } else {
        navigate('/userDashboard');
      }
    } else {
      navigate('/signup');
    }
  };

  return (
    <section
      className="bg-light d-flex align-items-center"
      style={{ minHeight: '85vh' }}
    >
      <div className="container text-center">
        <h2 className="mb-4">University Resource Booking Made Simple</h2>
        <p className="lead mb-5 col-lg-8 mx-auto">
          Book study rooms, labs, sports facilities, and specialized equipment with ease. Manage
          your reservations and collaborate with your academic community.
        </p>

        {/* Button row */}
        <div className="d-grid gap-2 d-sm-flex justify-content-center">
          {/* Large primary button linking to the signup page or dashboard */}
          <Button
            variant="primary"
            size="lg"
            className="px-4 me-sm-3"
            onClick={handleButtonClick}
          >
            {isLoggedIn ? 'Go to your dashboard' : 'Sign Up & Start Booking'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
