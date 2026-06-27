import React from "react";
import programs from "../data/programs";
import ProgramCards from "./ProgramCards";

function Programs() {
    return (
        <section className="projects section" id="projects">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Featured Programs</h2>
                </div>

                <div className="programs__grid">
                    {programs.map((program) => (
                        <ProgramCards key={program.id} program={program} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Programs;
