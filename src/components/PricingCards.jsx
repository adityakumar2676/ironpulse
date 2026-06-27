import React from "react";

function PricingCards({ pricing }) {
    return (
        <article
            className={`pricing-card ${pricing.popular ? "pricing-card--popular" : ""}`}
        >
            <div className="pricing-card__body">
                <div className="pricing-card__header">
                    <h3 className="pricing-card__name">{pricing.name}</h3>

                    <span className="pricing-card__price">
                        ₹{pricing.price}
                    </span>

                    <p className="pricing-card__description">
                        {pricing.description}
                    </p>

                    <ul className="pricing-card__features">
                        {pricing.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}
export default PricingCards;
