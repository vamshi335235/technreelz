import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            const sections = document.querySelectorAll('section[id]');
            const scrollY = window.pageYOffset + 100;

            sections.forEach(current => {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop;
                const sectionId = current.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    setActiveSection(sectionId);
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <nav className="nav container">
                <a href="#home" className="nav__logo">
                    Tech<span className="logo-accent">N</span>Reelz
                </a>

                <div className={`nav__menu ${isMenuOpen ? 'nav__menu--open' : ''}`}>
                    <ul className="nav__list">
                        <li><a href="#home" className={`nav__link ${activeSection === 'home' ? 'nav__link--active' : ''}`} onClick={closeMenu}>Home</a></li>
                        <li><a href="#services" className={`nav__link ${activeSection === 'services' ? 'nav__link--active' : ''}`} onClick={closeMenu}>Services</a></li>
                        <li><a href="#work" className={`nav__link ${activeSection === 'work' ? 'nav__link--active' : ''}`} onClick={closeMenu}>Our Work</a></li>
                        <li><a href="#packages" className={`nav__link ${activeSection === 'packages' ? 'nav__link--active' : ''}`} onClick={closeMenu}>Packages</a></li>
                        <li><a href="#contact" className={`nav__link ${activeSection === 'contact' ? 'nav__link--active' : ''}`} onClick={closeMenu}>Contact</a></li>
                    </ul>

                    <div className="nav__close" onClick={closeMenu}>
                        <i className="fa-solid fa-xmark"></i>
                    </div>
                </div>

                <div className="nav__actions">
                    <a href="#contact" className="btn btn--gradient nav__btn-desktop">Book Now</a>
                    <div className="nav__toggle" onClick={toggleMenu}>
                        <i className="fa-solid fa-bars"></i>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
