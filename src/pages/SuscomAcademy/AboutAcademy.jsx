import React from "react";
import "./AboutAcademy.css";

const AboutAcademy = () => {
  const courses = [
    "Full Stack Development",
    "Frontend Development",
    "Backend Development",
    "UI / UX Designing",
    "Digital Marketing",
    "Python & Django",
    "Data Analytics",
    "AI & Automation Tools",
    "Mobile App Development",
    "Cloud Computing Basics",
  ];

  const whyChoose = [
    "Industry-Level Training",
    "Live Practical Projects",
    "Experienced Instructors",
    "Internship Opportunities",
    "Job Assistance Program",
    "Modern & Smart Learning Methods",
  ];

  const learningProcess = [
    "Concept Learning",
    "Hands-on Practice",
    "Live Projects",
    "Assignments",
    "Assessments",
    "Certification",
  ];

  return (
    <section className="academy-about-section">
      <div className="intro-box">
        <h2>About Suscom Academy</h2>
        <p>
          <strong>Suscom Academy</strong> is dedicated to empowering students
          and beginners with the skills required in today’s digital world. Our
          mission is to provide <strong>industry-ready training</strong>
          through real-world projects, expert guidance, and a supportive
          learning environment.Whether you're starting your career or upgrading
          your skills—Suscom Academy helps you grow smart, fast, and
          confidently.
        </p>
      </div>

      <div className="academy-grid">
        <div className="info-card">
          <h3>Courses We Offer</h3>
          <ul>
            {courses.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="info-card">
          <h3>Why Choose Us</h3>
          <ul>
            {whyChoose.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>

        <div className="info-card">
          <h3>Learning Process</h3>
          <ul>
            {learningProcess.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutAcademy;
