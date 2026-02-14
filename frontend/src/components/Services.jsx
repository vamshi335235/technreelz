import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Services = () => {
    const [services, setServices] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await api.get('/api/services');
                setServices(res.data);
            } catch (err) {
                console.error('Error fetching services:', err);
                // Fallback to static data if API fails
                setServices([
                    {
                        title: "Web Development",
                        description: "Custom business websites, ecommerce platforms & landing pages.",
                        icon: "fa-solid fa-code",
                        image: "assets/web_dev_service.png",
                        fallbackImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        title: "App Development",
                        description: "Scalable Android & iOS applications tailored for your brand.",
                        icon: "fa-solid fa-mobile-screen",
                        image: "assets/app_dev_service.png",
                        fallbackImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        title: "Content Production",
                        description: "Instagram Reels, YouTube Shorts & Full-Length Video Production.",
                        icon: "fa-solid fa-video",
                        image: "assets/content_production.png",
                        fallbackImage: "https://images.unsplash.com/photo-1492691523567-6170c3608d51?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        title: "Digital Promotions",
                        description: "Influencer marketing, brand campaigns & targeted promotions.",
                        icon: "fa-solid fa-bullhorn",
                        image: "assets/digital_promotions.png",
                        fallbackImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        title: "Events",
                        description: "Corporate events, brand launches & social event management.",
                        icon: "fa-solid fa-calendar-check",
                        image: "assets/events_service.png",
                        fallbackImage: "https://images.unsplash.com/photo-1540575861501-7ad0582373f2?auto=format&fit=crop&q=80&w=800"
                    },
                    {
                        title: "Photography",
                        description: "Weddings, Haldi, Product Shoots & Professional Brand Photography.",
                        icon: "fa-solid fa-camera",
                        image: "assets/photography_service.png",
                        fallbackImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800"
                    }
                ]);
            }
        };
        fetchServices();
    }, []);

    const displayedServices = showAll ? services : services.slice(0, 3);

    return (
        <section className="section services" id="services">
            <div className="container relative z-10">
                <div className="section__header">
                    <span className="section__subtitle">Excellence Guaranteed</span>
                    <h2 className="section__title">Our Elite Services</h2>
                    <p className="section__description text-center mx-auto">Complete digital solutions designed to propel your business into the future.</p>
                </div>

                <div className="services__container grid">
                    {displayedServices.map((service, index) => (
                        <div className="service__card" key={index}>
                            <div className="service__img-container">
                                <img
                                    src={service.image.startsWith('assets') ? `/${service.image}` : service.image}
                                    className="service__card-img"
                                    alt={service.title}
                                    onError={(e) => { e.target.src = service.fallbackImage }}
                                />
                                <div className="service__overlay"></div>
                            </div>

                            <div className="service__content">
                                <div className="service__icon">
                                    <i className={service.icon}></i>
                                </div>

                                <h3 className="service__title">{service.title}</h3>
                                <p className="service__description">{service.description}</p>

                                <a href="#contact" className="service__link">
                                    Learn More <i className="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {services.length > 3 && (
                    <div className="services__view-more">
                        <button
                            className="btn btn--outline"
                            onClick={() => setShowAll(!showAll)}
                        >
                            {showAll ? (
                                <>Show Less <i className="fa-solid fa-chevron-up ml-2"></i></>
                            ) : (
                                <>View All Services <i className="fa-solid fa-chevron-down ml-2"></i></>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Services;
