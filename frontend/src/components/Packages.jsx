import React from 'react';

const Packages = () => {
    const packages = [
        {
            id: 1,
            name: "Static Website",
            icon: "fa-solid fa-file-code",
            tagline: "Perfect for Portfolios & Landing Pages",
            description: "Fast, secure, and SEO-friendly static websites built with modern HTML, CSS & JavaScript.",
            features: [
                { text: "5-7 Pages", included: true },
                { text: "Responsive Design", included: true },
                { text: "SEO Optimized", included: true },
                { text: "Contact Form", included: true },
                { text: "Fast Loading Speed", included: true }
            ],
            color: "from-blue-500 to-cyan-500",
            borderColor: "border-blue-200",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
            popular: false
        },
        {
            id: 2,
            name: "Dynamic Website",
            icon: "fa-solid fa-database",
            tagline: "Interactive & Data-Driven",
            description: "Full-stack dynamic websites with backend integration, database, user authentication & admin panel.",
            features: [
                { text: "Unlimited Pages", included: true },
                { text: "Database Integration", included: true },
                { text: "User Authentication", included: true },
                { text: "Admin Panel", included: true },
                { text: "Payment Gateway", included: true }
            ],
            color: "from-purple-500 to-pink-500",
            borderColor: "border-purple-200",
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
            popular: true
        },
        {
            id: 3,
            name: "Custom Framework",
            icon: "fa-solid fa-rocket",
            tagline: "Enterprise-Grade Solutions",
            description: "Cutting-edge applications built with React, Next.js, Vue, or Angular for maximum performance.",
            features: [
                { text: "Modern Framework (React/Next/Vue)", included: true },
                { text: "Server-Side Rendering", included: true },
                { text: "Advanced State Management", included: true },
                { text: "Cloud Deployment", included: true },
                { text: "Scalable Infrastructure", included: true }
            ],
            color: "from-emerald-500 to-teal-500",
            borderColor: "border-emerald-200",
            iconBg: "bg-emerald-100",
            iconColor: "text-emerald-600",
            popular: false
        }
    ];

    return (
        <section className="section packages" id="packages">
            <div className="container relative z-10">
                <div className="section__header">
                    <span className="section__subtitle">Choose Your Solution</span>
                    <h2 className="section__title">Website & App Development Packages</h2>
                    <p className="section__description text-center mx-auto">From simple static sites to enterprise-grade applications, we've got the perfect solution for your business needs.</p>
                </div>

                {/* Packages Grid */}
                <div className="packages__container grid">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.id}
                            className={`package__card ${pkg.popular ? 'package__card--highlighted' : ''}`}
                        >
                            {/* Popular Badge */}
                            {pkg.popular && (
                                <div className="package__popular-badge">
                                    Best Value
                                </div>
                            )}

                            <div className="package__header">
                                <div className="package__icon-vov">
                                    <i className={pkg.icon}></i>
                                </div>
                                <p className="package__tagline">{pkg.tagline}</p>
                                <h3 className="package__name">{pkg.name}</h3>
                            </div>

                            <div className="package__content">
                                <p className="package__desc">{pkg.description}</p>

                                <ul className="package__list">
                                    {pkg.features.map((feature, index) => (
                                        <li key={index} className={feature.included ? '' : 'feature--omitted'}>
                                            <i className={`fa-solid ${feature.included ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i>
                                            <span>{feature.text}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a href="#contact" className={`btn btn--full package__btn ${pkg.popular ? 'btn--gradient' : 'btn--outline'}`}>
                                    Choose Package
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="packages__cta">
                    <h3 className="packages__cta-title">Not Sure Which Package Fits?</h3>
                    <p className="packages__cta-text">Let's discuss your project and find the perfect solution together.</p>
                    <div className="packages__cta-btns">
                        <a href="#contact" className="btn btn--white">
                            <i className="fa-solid fa-calendar-check mt-1"></i> FREE CONSULTATION
                        </a>
                        <a href="https://wa.me/918499937056" className="btn btn--whatsapp">
                            <i className="fa-brands fa-whatsapp text-xl"></i> WHATSAPP CHAT
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Packages;
