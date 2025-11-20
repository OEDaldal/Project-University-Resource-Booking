import Header from '../components/Layout/Header';
import FeaturesSection from '../components/Landing/FeatureSection';
import HeroSection from '../components/Landing/HeroSection';
import { useEffect } from 'react';

const Landing = () => {

  // Set page title on component mount
  useEffect(() => {
    document.title = 'Home | CampusBook';
  }, []);

  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
    </>
  );
};

export default Landing;
