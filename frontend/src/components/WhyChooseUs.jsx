import React from 'react';

const WhyChooseUs = () => {
    const reasons = [
        {
            icon: "fa-solid fa-layer-group",
            title: "All-In-One Digital Platform",
            description: "Build, promote, and scale without needing multiple vendors."
        },
        {
            icon: "fa-solid fa-users-viewfinder",
            title: "Strong Influencer Network",
            description: "Access to top influencers to boost your brand reach instantly."
        },
        {
            icon: "fa-solid fa-chart-line",
            title: "Result-Oriented Campaigns",
            description: "Our focus is on your ROI and measurable business growth."
        }
    ];

    return (
        <section className="section why" id="why">
            <div className="container relative z-10">
                <div className="section__header">
                    <span className="section__subtitle">Why Choose Us</span>
                    <h2 className="section__title">Our <span className="hero__highlight">Advantages</span></h2>
                    <p className="section__description text-center mx-auto">Delivering excellence through innovation and expertise.</p>
                </div>

                <div className="why__grid grid">
                    {reasons.map((item, index) => (
                        <div className="why__item-card" key={index}>
                            <div className="why__icon-vov">
                                <i className={item.icon}></i>
                            </div>
                            <div className="why__info">
                                <h4 className="why__title">{item.title}</h4>
                                <p className="why__text">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
