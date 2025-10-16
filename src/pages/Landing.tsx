import { Navbar } from '../components/Layout/Header';
import FeaturesSection from '../components/Landing/FeatureSection';
import HeroSection from '../components/Landing/HeroSection';

const Landing = () => {
    return (
        <>
            <Navbar />
            <HeroSection />
            <FeaturesSection />
        </>
    );
};

export default Landing;