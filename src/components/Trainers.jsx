import React from "react";
import TrainerCards from "./TrainerCards";
import trainers from "../data/trainers";

function Trainers() {
    return (
        <section className="trainers section" id="trainers">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">meet our trainers</h2>
                </div>

                <div className="trainer__grid">
                    {trainers.map((trainer) => (
                        <TrainerCards key={trainer.id} trainer={trainer} />
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Trainers;
