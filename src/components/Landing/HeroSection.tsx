/**
 * HeroSection
 * - Main banner section of the landing page that introduces the platform
 * - Highlights the app’s core purpose and provides a primary call-to-action button
 * - Encourages users to sign up and start booking immediately
 *
 * Notes:
 * - Uses Bootstrap utility classes for responsive layout and spacing.
 * - Currently links to the /signup route directly.
 */

import React from 'react';
// Imports the React library. This is needed to define React components like HeroSection.

import { Button } from 'react-bootstrap';
// Imports the Bootstrap Button component (a pre-styled button element).

// HeroSection is a React Functional Component (React.FC)
// It defines the large "hero" banner at the top of the landing page.
const HeroSection: React.FC = () => {
  return (
    // <section> defines a distinct section of the page, styled with padding (py-5) and a light background.
    <section className="py-5 bg-light">
      {/* Bootstrap container centers content and adds horizontal spacing */}
      <div className="container text-center py-5">
        {/* Main headline of the hero section */}
        <h2 className="mb-4">University Resource Booking Made Simple</h2>

        {/* Lead paragraph with a slightly larger font to emphasize the message */}
        <p className="lead mb-5 col-lg-8 mx-auto">
          Book study rooms, labs, sports facilities, and specialized equipment with ease. Manage
          your reservations and collaborate with your academic community.
        </p>

        {/* Button row — uses Bootstrap’s grid utilities for spacing and alignment */}
        <div className="d-grid gap-2 d-sm-flex justify-content-center">
          {/* Large primary button linking to the signup page */}
          <Button variant="primary" size="lg" className="px-4 me-sm-3" href="/signup">
            Sign Up & Start Booking
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
