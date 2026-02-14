import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Work = () => {
    const [works, setWorks] = useState([]);
    const [filteredWorks, setFilteredWorks] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        // Fetch works... (mock for now to ensure smooth UI dev)
        const fallbackWork = [
            {
                title: "Luxe Fashion E-com",
                description: "Custom Shopify store with premium UX for a high-end brand.",
                category: "web",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
                link: "https://example.com/fashion",
                isVideo: false
            },
            {
                title: "Startup Launch Gear",
                description: "Integrated influencer marketing campaign for a niche startup.",
                category: "promo",
                image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
                link: "https://example.com/startup",
                isVideo: false
            },
            {
                title: "Cafe Viral Campaign",
                description: "Reached 1M+ views for an artisan cafe in Hyderabad.",
                category: "reels",
                image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
                link: "https://instagram.com/cafe",
                isVideo: true,
                embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
            },
            {
                title: "HyderTech Expo 2025",
                description: "Full scale event management and digital coverage.",
                category: "events",
                image: "https://images.unsplash.com/photo-1540575861501-7ad0582373f2?auto=format&fit=crop&q=80&w=800",
                link: "https://example.com/expo",
                isVideo: false
            },
            {
                title: "Grand Wedding Shoot",
                description: "Cinematic wedding coverage with high-end post-production.",
                category: "photo",
                image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
                link: "https://example.com/wedding",
                isVideo: false
            },
            {
                title: "ExpressEats App",
                description: "Intuitive food delivery application for local vendors.",
                category: "app",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
                link: "https://example.com/app",
                isVideo: false
            }
        ];

        const fetchWorks = async () => {
            try {
                const res = await api.get('/api/work');
                if (res.data && res.data.length > 0) {
                    setWorks(res.data);
                    setFilteredWorks(res.data);
                } else {
                    setWorks(fallbackWork);
                    setFilteredWorks(fallbackWork);
                }
            } catch (err) {
                console.error('Error fetching work:', err);
                setWorks(fallbackWork);
                setFilteredWorks(fallbackWork);
            }
        };
        fetchWorks();
    }, []);

    const filterTabs = [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Websites' },
        { id: 'app', label: 'Apps' },
        { id: 'promo', label: 'Promotions' },
        { id: 'reels', label: 'Reels' },
        { id: 'events', label: 'Events' },
        { id: 'photo', label: 'Photography' }
    ];

    const filterWork = (category) => {
        setActiveFilter(category);
        if (category === 'all') {
            setFilteredWorks(works);
        } else {
            setFilteredWorks(works.filter(w => w.category === category));
        }
    };

    const openProject = (work) => {
        setSelectedProject(work);
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeProject = () => {
        setSelectedProject(null);
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };

    const displayWorks = isExpanded ? filteredWorks : filteredWorks.slice(0, 6);

    return (
        <section className="section work" id="work">
            <div className="container relative z-10">
                <div className="section__header">
                    <span className="section__subtitle">Digital Craftsmanship</span>
                    <h2 className="section__title">Our Recent Work</h2>
                    <p className="section__description text-center mx-auto">A glimpse into our high-performance digital solutions.</p>
                </div>

                {/* Filters */}
                <div className="work__filters">
                    {filterTabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`work__item ${activeFilter === tab.id ? 'active-work' : ''}`}
                            onClick={() => {
                                filterWork(tab.id);
                                setIsExpanded(false); // Reset expansion on filter change
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Grid Container */}
                <div className={`work__container ${isExpanded ? 'work__container--expanded grid' : 'work__container--scroll'}`}>
                    {displayWorks.map((work, index) => (
                        <div
                            className="work__card"
                            key={index}
                            onClick={() => openProject(work)}
                        >
                            <div className="work__img-container">
                                <img src={work.image} alt={work.title} className="work__img" />
                                <div className="work__overlay">
                                    <span className="work__button-vov">View Case Study</span>
                                </div>
                                {work.isVideo && (
                                    <div className="work__play-icon">
                                        <i className="fa-solid fa-play"></i>
                                    </div>
                                )}
                            </div>
                            <div className="work__content">
                                <h3 className="work__title">{work.title}</h3>
                                <p className="work__desc">{work.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                {
                    filteredWorks.length > 6 && (
                        <div className="work__view-more">
                            <button className="btn btn--outline" onClick={toggleExpand}>
                                {isExpanded ? (
                                    <>Show Less <i className="fa-solid fa-chevron-up ml-2"></i></>
                                ) : (
                                    <>View All Projects <i className="fa-solid fa-chevron-down ml-2"></i></>
                                )}
                            </button>
                        </div>
                    )
                }
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <div className="work__modal">
                    <div className="work__modal-overlay" onClick={closeProject}></div>
                    <div className="work__modal-content">
                        <button
                            className="work__modal-close"
                            onClick={closeProject}
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        <div className="work__modal-grid">
                            <div className="work__modal-visual">
                                {selectedProject.embedUrl ? (
                                    <iframe
                                        src={selectedProject.embedUrl}
                                        className="work__modal-iframe"
                                        title={selectedProject.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                ) : (
                                    <img src={selectedProject.image} alt={selectedProject.title} className="work__modal-img" />
                                )}
                            </div>
                            <div className="work__modal-info">
                                <span className="work__modal-category">
                                    {selectedProject.category}
                                </span>
                                <h2 className="work__modal-title">{selectedProject.title}</h2>
                                <p className="work__modal-description">{selectedProject.description}</p>

                                <div className="work__modal-actions">
                                    <a
                                        href={selectedProject.link || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn--gradient work__modal-btn"
                                    >
                                        Visit Live Project <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Work;
