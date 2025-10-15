import React from 'react';
import { Button } from 'react-bootstrap';

const HeroSection: React.FC = () => {
    return (
        <section className="py-5 bg-light">
            <div className="container text-center py-5">
                <h2 className="mb-4">University Resource Booking Made Simple</h2>
                <p className="lead mb-5 col-lg-8 mx-auto">
                    Book study rooms, labs, sports facilities, and specialized equipment with ease.
                    Manage your reservations and collaborate with your academic community.
                </p>
                <div className="d-grid gap-2 d-sm-flex justify-content-center">
                    <Button variant="primary" size="lg" className="px-4 me-sm-3" href="/signup">
                        Start Booking Now
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;