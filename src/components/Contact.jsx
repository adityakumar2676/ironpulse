import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(formData);

        // TODO: Send data to EmailJS / Formspree / Backend

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
        });
    };

    return (
        <section className="contact section" id="contact">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">
                        Have questions or ready to begin your fitness journey?
                        We'd love to hear from you.
                    </p>
                </div>

                <div className="contact-grid">
                    {/* Contact Form */}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone" className="form-label">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                className="form-input"
                                placeholder="+91 98765 43210"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                placeholder="Tell us about your fitness goals..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Send Message
                        </button>
                    </form>

                    {/* Right Side */}
                    <div className="contact-info">
                        <h3>Visit IronPulse</h3>

                        <p>
                            Join our community and take the first step toward a
                            stronger, healthier lifestyle.
                        </p>

                        <div className="contact-details">
                            <p>
                                <strong>📍 Address</strong>
                                <br />
                                123 Fitness Street
                                <br />
                                New Delhi, India
                            </p>

                            <p>
                                <strong>📞 Phone</strong>
                                <br />
                                +91 98765 43210
                            </p>

                            <p>
                                <strong>✉ Email</strong>
                                <br />
                                hello@ironpulse.com
                            </p>

                            <p>
                                <strong>🕒 Hours</strong>
                                <br />
                                Monday – Saturday
                                <br />
                                6:00 AM – 10:00 PM
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
