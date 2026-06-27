import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-inner">
                {/* Brand */}
                <div className="footer-brand">
                    <h2 className="logo">IronPulse</h2>

                    <p className="footer-tagline">
                        Building stronger bodies, healthier lifestyles, and a
                        community that inspires you to push beyond your limits.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="footer-col-title">Quick Links</h3>

                    <nav className="footer-links">
                        <a href="#home" className="footer-link">
                            Home
                        </a>

                        <a href="#about" className="footer-link">
                            About
                        </a>

                        <a href="#programs" className="footer-link">
                            Programs
                        </a>

                        <a href="#contact" className="footer-link">
                            Contact
                        </a>
                    </nav>
                </div>

                {/* Programs */}
                <div>
                    <h3 className="footer-col-title">Programs</h3>

                    <nav className="footer-links">
                        <a href="#" className="footer-link">
                            Strength Training
                        </a>

                        <a href="#" className="footer-link">
                            Weight Loss
                        </a>

                        <a href="#" className="footer-link">
                            Personal Training
                        </a>

                        <a href="#" className="footer-link">
                            Group Classes
                        </a>
                    </nav>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="footer-col-title">Contact</h3>

                    <div className="footer-links">
                        <span className="footer-link">📍 New Delhi, India</span>

                        <a href="tel:+919876543210" className="footer-link">
                            +91 98765 43210
                        </a>

                        <a
                            href="mailto:hello@ironpulse.com"
                            className="footer-link"
                        >
                            hello@ironpulse.com
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p className="footer-copy">
                    © {year} IronPulse. All rights reserved.
                </p>

                <div className="social-links">
                    <a href="#" className="social-link" aria-label="Facebook">
                        <FaFacebookF />
                    </a>

                    <a href="#" className="social-link" aria-label="Instagram">
                        <FaInstagram />
                    </a>

                    <a href="#" className="social-link" aria-label="X">
                        <FaXTwitter />
                    </a>

                    <a href="#" className="social-link" aria-label="YouTube">
                        <FaYoutube />
                    </a>
                </div>
            </div>
        </footer>
    );
}
