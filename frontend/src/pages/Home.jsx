import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Work from '../components/Work';
import Packages from '../components/Packages';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="min-h-screen bg-body-color text-text-color font-sans antialiased">
            <Header />
            <main className="overflow-hidden">
                <Hero />
                <Services />
                <WhyChooseUs />
                <Work />
                <Packages />
                <Contact />
            </main>
            <Footer />

            {/* Mobile Sticky CTA */}
            <a href="https://wa.me/918499937056" className="sticky-btn">
                Book Free Consultation
            </a>
        </div>
    );
};

export default Home;
