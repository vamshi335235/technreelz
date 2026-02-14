import React, { useState, useEffect } from 'react';
const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const [slides, setSlides] = useState([
        {
            title: "Offline Today,",
            subtitle: "Online Tomorrow",
            highlight: "Scale",
            description: "From local stores to pan-India reach — websites, apps, and online solutions to scale your business.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200",
            tags: ["High-Scale Web", "Enterprise Apps", "Cloud Architecture"],
            category: "websites"
        },
        {
            title: "Boost Your Business",
            subtitle: "Visibility",
            highlight: "Targeted",
            description: "Targeted promotions for interior, clothing, and every type of business — get noticed by your ideal audience.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
            tags: ["Digital Ads", "Niche Growth", "Market Reach"],
            category: "reels"
        },
        {
            title: "Viral Reels &",
            subtitle: "Video Content",
            highlight: "Viral",
            description: "High-quality Instagram reels, YouTube shorts, and full videos — create social media fame and engagement for your brand.",
            image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1200",
            tags: ["Instagram Reels", "YouTube Shorts", "Brand Engagement"],
            category: "reels"
        },
        {
            title: "Capture Every",
            subtitle: "Moment",
            highlight: "Preserve",
            description: "Professional photography and event coverage — from weddings to product shoots, we make every moment memorable.",
            image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
            tags: ["Grand Weddings", "Product Shoots", "Event Coverage"],
            category: "photography"
        }
    ]);

    useEffect(() => {
        const fetchHero = async () => {
            const API_BASE = import.meta.env.VITE_API_URL || '';
            try {
                const res = await fetch(`${API_BASE}/api/hero`);
                const data = await res.json();
                if (data && data.length > 0) {
                    setSlides(data);
                }
            } catch (err) {
                console.error("Error fetching hero slides:", err);
            }
        };
        fetchHero();

        const interval = setInterval(() => {
            setCurrentSlide((prev) => slides.length > 0 ? (prev + 1) % slides.length : 0);
        }, 5000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };


    return (
        <section className="hero" id="home">
            <div className="hero__container container">
                {/* Left Side - Text Content */}
                <div className="hero__content">
                    <div className="hero__badge">
                        <i className="fa-solid fa-bolt"></i> <span>Premium Digital Solutions</span>
                    </div>
                    <h1 className="hero__title">
                        {slides[currentSlide].title} <br />
                        <span className="hero__highlight">{slides[currentSlide].subtitle}</span>
                    </h1>

                    <p className="hero__description">
                        {slides[currentSlide].description}
                    </p>

                    <div className="hero__tags">
                        {slides[currentSlide].tags.map((tag, index) => (
                            <span key={index} className="hero__tag">{tag}</span>
                        ))}
                    </div>

                    <div className="hero__buttons">
                        <a href="#contact" className="btn btn--gradient">
                            Get Free Consultation <i className="fa-solid fa-arrow-right"></i>
                        </a>
                        <a href="#work" className="btn btn--outline">
                            View Our Work
                        </a>
                    </div>

                    {/* Slide Indicators */}
                    <div className="hero__indicators">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`hero__indicator ${currentSlide === index ? 'hero__indicator--active' : ''}`}
                                onClick={() => goToSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            ></button>
                        ))}
                    </div>
                </div>

                {/* Right Side - Image Slider */}
                <div className="hero__visual">
                    <div className="hero__slider">
                        {slides.map((slide, index) => (
                            <img
                                key={index}
                                src={slide.image}
                                alt={slide.title}
                                className={`hero__img ${currentSlide === index ? 'hero__img--active' : ''}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
