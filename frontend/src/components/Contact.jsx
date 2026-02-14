import React, { useState } from 'react';
import api from '../utils/api';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Construct Professional WhatsApp Message
        const whatsappNumber = "918499937056";
        const message = encodeURIComponent(
            `🚀 *New Project Inquiry: TechNReelz*\n\n` +
            `👤 *Name:* ${formData.name}\n` +
            `📞 *Phone:* ${formData.phone}\n` +
            `🛠️ *Service:* ${formData.subject}\n` +
            `💬 *Message:* ${formData.message}\n\n` +
            `_Sent via TechNReelz Website_`
        );

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

        try {
            await api.post('/api/contact', formData);
        } catch (err) {
            console.error("Record save failed, continuing to WhatsApp...");
        }

        // Show premium success feedback
        setShowSuccess(true);
        setIsSubmitting(false);

        // Redirect after short delay for better UX
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            setShowSuccess(false);
            setFormData({ name: '', phone: '', subject: '', message: '' });
        }, 1500);
    };

    return (
        <section className="section contact" id="contact">
            <div className="container relative z-10">
                <div className="section__header">
                    <span className="section__subtitle">Get In Touch</span>
                    <h2 className="section__title">Ready to Start?</h2>
                    <p className="section__description text-center mx-auto">Let's discuss your project and bring your vision to life.</p>
                </div>

                <div className="contact__container grid">
                    {/* Info Side */}
                    <div className="contact__info">
                        <div className="contact__info-content">
                            <h2 className="contact__info-title">Let's Build Something Great</h2>
                            <p className="contact__info-text italic">Whether you're a startup or an established brand, we have the fuel for your digital growth.</p>

                            <div className="contact__details">
                                <div className="contact__item">
                                    <div className="contact__icon">
                                        <i className="fa-solid fa-phone"></i>
                                    </div>
                                    <span className="contact__text">+91 84999 37056</span>
                                </div>
                                <div className="contact__item">
                                    <div className="contact__icon">
                                        <i className="fa-solid fa-envelope"></i>
                                    </div>
                                    <span className="contact__text">technreelz@gmail.com</span>
                                </div>
                                <div className="contact__item">
                                    <div className="contact__icon">
                                        <i className="fa-solid fa-location-dot"></i>
                                    </div>
                                    <span className="contact__text">Manikonda, Hyderabad</span>
                                </div>
                            </div>
                        </div>

                        <div className="contact__whatsapp-vov">
                            <a href="https://wa.me/918499937056" className="btn btn--white btn--whatsapp">
                                <i className="fa-brands fa-whatsapp"></i> MESSAGE ON WHATSAPP
                            </a>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="contact__form-content relative">
                        {showSuccess && (
                            <div className="contact__success-overlay">
                                <div className="contact__success-box">
                                    <div className="contact__success-icon">
                                        <i className="fa-solid fa-circle-check"></i>
                                    </div>
                                    <h3>Message Received!</h3>
                                    <p>Opening WhatsApp to finalize your inquiry...</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact__form">
                            <div className="form__group-grid">
                                <div className="form__group">
                                    <label className="form__label">Name</label>
                                    <input type="text" name="name" placeholder="John Doe" className="form__input" value={formData.name} onChange={handleChange} required />
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Mobile Number</label>
                                    <input type="tel" name="phone" placeholder="+91 00000 00000" className="form__input" value={formData.phone} onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="form__group">
                                <label className="form__label">Project Type</label>
                                <select name="subject" className="form__input" value={formData.subject} onChange={handleChange} required>
                                    <option value="" disabled>Select a Service</option>
                                    <option value="Website Development">Website Development</option>
                                    <option value="App Development">App Development</option>
                                    <option value="Promotions">Promotions</option>
                                    <option value="Reels / Content">Reels / Content</option>
                                    <option value="Events">Events</option>
                                    <option value="Photography">Photography</option>
                                    <option value="Full Digital Setup">Full Digital Setup</option>
                                </select>
                            </div>
                            <div className="form__group">
                                <label className="form__label">Message</label>
                                <textarea name="message" placeholder="Tell us about your project..." className="form__input form__textarea" value={formData.message} onChange={handleChange} required></textarea>
                            </div>
                            <button type="submit" className="btn btn--gradient btn--full" disabled={isSubmitting}>
                                {isSubmitting ? 'PROCESSING...' : 'GROW WITH US'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
