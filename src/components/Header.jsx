import React, { useState } from "react";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="navbar__inner">
                <a href="#home" className="navbar__logo">
                    IronPulse <span className="navbar__logo-dot"></span>
                </a>

                <nav className="navbar__nav">
                    <a href="#home" className="navbar__link active">
                        Home
                    </a>
                    <a href="#projects" className="navbar__link">
                        programs
                    </a>
                    <a href="#trainers" className="navbar__link">
                        trainers
                    </a>
                    <a href="#pricing" className="navbar__link">
                        pricing
                    </a>
                    <a href="#testimonials" className="navbar__link">
                        testimonial
                    </a>
                    <a href="#contact" className="navbar__link">
                        contact
                    </a>
                </nav>

                <div className="navbar__cta">
                    <a href="#contact" className="btn btn-primary">
                        JOIN NOW
                    </a>
                </div>

                <button
                    className={`navbar__hamburger ${isMenuOpen ? "open" : ""}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            <div className={`navbar__mobile-menu ${isMenuOpen ? "open" : ""}`}>
                <a
                    href="#home"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    HOME
                </a>
                <a
                    href="#projects"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    PROGRAMS
                </a>
                <a
                    href="#skills"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    TRAINERS
                </a>
                <a
                    href="#contact"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    PRICING
                </a>
                <a
                    href="#contact"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    ABOUT
                </a>
                <a
                    href="#contact"
                    className="navbar__mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                >
                    CONTACT
                </a>

                <div style={{ padding: "var(--space-4) var(--space-6)" }}>
                    <a
                        href="#resume"
                        className="btn btn-primary"
                        style={{ width: "100%" }}
                    >
                        JOIN NOW
                    </a>
                </div>
            </div>
        </header>
    );
}

export default Header;
