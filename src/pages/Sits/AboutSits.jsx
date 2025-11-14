import AboutSection from "../../components/AboutSection";

const AboutSits = () => {
  return (
    <AboutSection
      title="Sidesh Info-Tech System (SITS)"
      description={
        <p>
          We provide simple, reliable and smart IT solutions designed to meet
          modern business needs. At{" "}
          <strong>Sidesh Info-Tech System (SITS)</strong>, our goal is to
          deliver efficient technology services that help businesses grow,
          automate and stay secure in a fast-changing digital world.
        </p>
      }
      icon="fas fa-code-branch"
      cards={[
        {
          heading: "Services",
          items: [
            "Software Development",
            "Website Development",
            "Mobile App Development",
            "IT Support & Maintenance",
          ],
        },
        {
          heading: "Technologies",
          items: ["React", "Node.js", "Python", "MySQL"],
        },
        {
          heading: "Workflow",
          items: ["Plan", "Design", "Develop", "Deliver"],
        },
      ]}
    />
  );
};

export default AboutSits;
