import AboutSection from "../../components/AboutSection";

const AboutSit = () => {
  return (
    <AboutSection
      title="Who Are We"
      description={
        <p>
          We are a passionate startup fueled by innovation, curiosity, and a
          commitment to creating smart IT solutions for the modern world. At{" "}
          <strong>Suscom Information Technology</strong>, we may be new in the
          industry, but we carry big dreams and bigger dedication. Our team is
          focused on solving real business problems through technology — with
          fresh ideas, flexible solutions, and a future-ready mindset. We
          believe in <strong>growing with our clients</strong>, learning every
          day, and building strong foundations for long-term success.
        </p>
      }
      icon="fas fa-laptop-code"
      cards={[
        {
          heading: "What We Do",
          items: [
            "Website Development",
            "Mobile App Development",
            "Cloud Solutions",
            "Software Development",
            "Cybersecurity",
            "Data Analytics",
            "IT Consulting",
            "CRM & ERP Solutions",
            "UI/UX Design",
            "Automation & AI Tools",
          ],
        },
        {
          heading: "Technologies We Use",
          items: [
            "React.js",
            "HTML",
            "CSS",
            "JavaScript",
            "Firebase",
            "MySQL",
            "UI/UX Design",
            "Git",
            "GitHub",
            "WordPress",
            "Python",
            "Django",
          ],
        },
        {
          heading: "Our Process",
          items: ["Discover", "Define", "Design", "Develop", "Deploy", "Deliver"],
        },
      ]}
    />
  );
};

export default AboutSit;
