/**
 * Landing Page
 * ---------------------------------------------
 * Overview:
 * The public homepage users see when first visiting the app.
 * It introduces CampusBook’s purpose and main features through
 * a hero banner and a features section, both styled with Bootstrap.
 *
 * Structure:
 * - Header/Navbar: Fixed top navigation shared across all pages.
 * - HeroSection: The main call-to-action banner (title, subtitle, and buttons).
 * - FeaturesSection: Highlights key features and benefits of the app.
 *
 * Used Components:
 * - Header (from Layout) → persistent global navigation bar
 * - HeroSection → top hero area introducing the platform
 * - FeaturesSection → displays core app features below the hero
 *
 * Notes:
 * - This is a static, public page (no authentication required).
 * - Serves as the entry point before users log in or sign up.
 * - Future enhancement: Add testimonials or live data preview section.
 */

import Header from '../components/Layout/Header';

// Importing the navigation bar

import FeaturesSection from '../components/Landing/FeatureSection';
// A section below the hero that lists the main features or benefits of the app.

import HeroSection from '../components/Landing/HeroSection';
// A Bootstrap layout component that provides horizontal padding and centers content.

// ------------------
// PAGE STRUCTURE
// ------------------
const Landing = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
    </>
  );
};

export default Landing;
