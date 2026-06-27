import React from "react";

function ProgramCards({ program }) {
    return (
        <article className="program-card">
            <div className="program-card__body">
                <img src={program.image} className="program-card__image" />
                <div className="program-card__header">
                    <h3 className="program-card__title">{program.title}</h3>

                    <p className="program-card__description">
                        {program.description}
                    </p>

                    <span className="program-card__tag">{program.tag}</span>
                </div>
            </div>
        </article>
    );
}

export default ProgramCards;
