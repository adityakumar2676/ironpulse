import React from "react";

function TrainerCards({ trainer }) {
    return (
        <article className="trainer-card">
            <div className="trainer-card__body">
                <div className="trainer-card__image-wrapper">
                    <img
                        src={trainer.image}
                        alt={trainer.name}
                        className="trainer-card__image"
                    />
                </div>
                <div className="trainer-card__header">
                    <h3 className="trainer-card__name">{trainer.name}</h3>
                    <span className="trainer-card__role">{trainer.role}</span>
                    <p className="trainer-card__experience">
                        {trainer.experience}
                    </p>
                </div>
            </div>
        </article>
    );
}

export default TrainerCards;
