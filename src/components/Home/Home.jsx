import React from 'react';
import HeroSection from './HeroSection';
import TopFeaturePage from './TopFeaturePage';

const Home = () => {
    return (
        <>
            <title>Project Sphere - Secure Software Development Platform</title>
            <header className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-blue-100">
                <HeroSection />
            </header>
            <TopFeaturePage />
        </>
    );
};

export default Home;