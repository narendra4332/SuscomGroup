import AboutSection from "../../components/AboutSection";

const AboutAcademy = () => {
  return (
    <AboutSection
      title="About Suscom Academy"
      description={
        <p>
          <strong>Suscom Academy</strong> is dedicated to empowering students
          and beginners with the skills required in today’s digital world. Our
          mission is to provide <strong>industry-ready training</strong> through
          real-world projects, expert guidance, and a supportive learning
          environment. Whether you're starting your career or upgrading your
          skills — Suscom Academy helps you grow smart, fast, and confidently.
        </p>
      }
      icon="fas fa-graduation-cap"
      cards={[
        {
          heading: "Courses We Offer",
          items: [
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
          ],
        },
        {
          heading: "Why Choose Us",
          items: [
            "Industry-Level Training",
            "Live Practical Projects",
            "Experienced Instructors",
            "Internship Opportunities",
            "Job Assistance Program",
            "Modern & Smart Learning Methods",
          ],
        },
        {
          heading: "Learning Process",
          items: [
            "Concept Learning",
            "Hands-on Practice",
            "Live Projects",
            "Assignments",
            "Assessments",
            "Certification",
          ],
        },
      ]}
    />
  );
};

export default AboutAcademy;
