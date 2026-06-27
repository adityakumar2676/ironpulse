import React from "react";
import pricings from "../data/pricings";
import PricingCards from "./PricingCards";

function Pricing() {
    return (
        <section className="pricing section" id="pricing">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">our plans</h2>
                </div>

                <div className="pricing-grid">
                    {pricings.map((pricing) => (
                        <PricingCards
                            key={pricing.id}
                            pricing={pricing}
                            popular={pricing.popular}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Pricing;
