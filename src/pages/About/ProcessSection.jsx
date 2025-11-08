import React from "react";
import './ProcessSection.css';


const ProcessSection = () => {
  const processSteps = [
    { title: "Discover", description: "We listen, observe, and understand your needs, goals, and challenges to gain complete clarity." },
    { title: "Define", description: "We clearly define project scope, objectives, timelines, and expectations for smooth execution." },
    { title: "Design", description: "We craft innovative and efficient solutions tailored to your specific requirements." },
    { title: "Develop", description: "We build and develop high-quality systems, products, or services using the best practices." },
    { title: "Deploy", description: "We deliver and implement the solution with complete support, training, and reliability." },
    { title: "Deliver", description: "We ensure performance, satisfaction, and long-term value through consistent quality and commitment." }
  ];

  return (
    <section className="process-section">
      <h2>Our 6-D Process</h2>
      <div className="process-grid">
        {processSteps.map((step, index) => (
          <div key={index} className="process-card">
            <span className="process-number">{`0${index + 1}`}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
