import React, { useState, useRef } from "react";
import testimonials from "../data/testimonials";

const CARDS_PER_VIEW = 3;

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const isAnimatingRef = useRef(false);

    const totalSlides = Math.ceil(testimonials.length / CARDS_PER_VIEW);

    // Block rapid clicks during transition
    const guard = (fn) => {
        if (isAnimatingRef.current) return;
        isAnimatingRef.current = true;
        setIsAnimating(true);
        fn();
        setTimeout(() => {
            isAnimatingRef.current = false;
            setIsAnimating(false);
        }, 420); // must match CSS transition duration
    };

    const handleNext = () => {
        guard(() =>
            setCurrentIndex((prev) => (prev + 1 >= totalSlides ? 0 : prev + 1)),
        );
    };

    const handlePrev = () => {
        guard(() =>
            setCurrentIndex((prev) =>
                prev === 0 ? totalSlides - 1 : prev - 1,
            ),
        );
    };

    // translateX moves by exactly one "page" (100%) per slide
    const translateX = -(currentIndex * 100);

    return (
        <section className="section testimonials" id="testimonials">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">What Our Members Say</h2>
                    <p className="section-subtitle">
                        Real stories from people transforming their lives at
                        IronPulse.
                    </p>
                </div>

                {/* Viewport: clips overflow, fixed height */}
                <div className="testimonials-viewport">
                    {/* Track: full width × totalSlides, slides horizontally */}
                    <div
                        className="testimonials-track"
                        style={{
                            transform: `translateX(${translateX}%)`,
                            width: `${totalSlides * 100}%`,
                        }}
                        aria-live="polite"
                    >
                        {/* Group cards into pages of CARDS_PER_VIEW */}
                        {Array.from({ length: totalSlides }).map(
                            (_, pageIdx) => (
                                <div
                                    key={pageIdx}
                                    className="testimonials-page"
                                    aria-hidden={pageIdx !== currentIndex}
                                >
                                    {testimonials
                                        .slice(
                                            pageIdx * CARDS_PER_VIEW,
                                            pageIdx * CARDS_PER_VIEW +
                                                CARDS_PER_VIEW,
                                        )
                                        .map((item) => (
                                            <article
                                                key={item.id}
                                                className="testimonial-card"
                                            >
                                                <p className="testimonial-review">
                                                    "{item.review}"
                                                </p>

                                                <div className="testimonial-footer">
                                                    <div>
                                                        <h3 className="testimonial-name">
                                                            {item.name}
                                                        </h3>

                                                        <div className="testimonial-rating">
                                                            {[
                                                                ...Array(
                                                                    item.rating,
                                                                ),
                                                            ].map((_, i) => (
                                                                <span key={i}>
                                                                    ★
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <div className="testimonials-actions">
                    <button
                        onClick={handlePrev}
                        className="btn btn-secondary"
                        disabled={isAnimating}
                        aria-label="Previous testimonials"
                    >
                        ← Previous
                    </button>

                    {/* Dot indicators */}
                    <div className="testimonials-dots" aria-hidden="true">
                        {Array.from({ length: totalSlides }).map((_, i) => (
                            <button
                                key={i}
                                className={`testimonials-dot ${i === currentIndex ? "active" : ""}`}
                                onClick={() => guard(() => setCurrentIndex(i))}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={handleNext}
                        className="btn btn-primary"
                        disabled={isAnimating}
                        aria-label="Next testimonials"
                    >
                        Next →
                    </button>
                </div>
            </div>
        </section>
    );
}
