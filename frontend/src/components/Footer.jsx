import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer__container grid">
                <div className="footer__brand">
                    <a href="#" className="footer__logo">
                        Tech<span className="logo-accent">N</span>Reelz
                    </a>
                    <p className="footer__text">Explosive digital growth for the next generation of brands. From Hyderabad to the world.</p>
                    <div className="footer__socials">
                        <a href="#" className="footer__social-link">
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                        <a href="#" className="footer__social-link">
                            <i className="fa-brands fa-linkedin"></i>
                        </a>
                        <a href="#" className="footer__social-link">
                            <i className="fa-brands fa-youtube"></i>
                        </a>
                    </div>
                </div>

                <div className="footer__links">
                    <h3 className="footer__title">Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#work">Our Work</a></li>
                        <li><a href="#packages">Packages</a></li>
                    </ul>
                </div>

                <div className="footer__contact">
                    <h3 className="footer__title">Get In Touch</h3>
                    <ul>
                        <li><i className="fa-solid fa-phone"></i> +91 84999 37056</li>
                        <li><i className="fa-solid fa-envelope"></i> hello@technreelz.com</li>
                        <li><i className="fa-solid fa-location-dot"></i> Hyderabad, India</li>
                    </ul>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} TechNReelz. Engineered for High-Performance Brands.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
