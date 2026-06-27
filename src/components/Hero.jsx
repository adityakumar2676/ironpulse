function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero__inner">
                <div className="hero__content">
                    <span className="hero__badge">
                        <span className="hero__badge-dot"></span>
                        BUILD STRENGTH, BUILD CONFIDENCE
                    </span>

                    <h1 className="hero__title">
                        Stronger
                        <span className="accent">Than Yesterday</span>
                    </h1>

                    <p className="hero__description">
                        IronPulse Fitness is more than a gym. It's a community
                        that pushes you, supports you, and transforms you.
                    </p>

                    <div className="hero__actions">
                        <a href="#" className="btn btn-primary">
                            Join Now
                        </a>

                        <a href="#" className="btn btn-secondary">
                            Explore Programs
                        </a>
                    </div>

                    <div className="hero__meta">
                        <div className="hero__stat">
                            <span className="hero__stat-value">2500+</span>
                            <span className="hero__stat-label">
                                Active members
                            </span>
                        </div>

                        <div className="hero__stat">
                            <span className="hero__stat-value">150+</span>
                            <span className="hero__stat-label">
                                weekly classes
                            </span>
                        </div>

                        <div className="hero__stat">
                            <span className="hero__stat-value">25+</span>
                            <span className="hero__stat-label">
                                expert trainer
                            </span>
                        </div>

                        <div className="hero__stat">
                            <span className="hero__stat-value">4.9/5</span>
                            <span className="hero__stat-label">
                                members rating
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Hero;
