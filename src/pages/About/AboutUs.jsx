import React from "react";
import HeroSection from "./HeroSection";
import InfoSection from "./InfoSection";
import WorkSection from "./WorkSection";
import ProcessSection from "./ProcessSection";

const AboutUs = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>

      {/* ================= PAGE CONTENT ================= */}

      {/* HERO SECTION (should contain ONE H1 internally) */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* WHO WE ARE */}
      <InfoSection
        id="who"
        title="Who We Are"
        items={[
          "SUSCOM Group is a diversified and forward-thinking Indian organization with a strong presence across multiple industries.",
          "We operate in engineering solutions, industrial and factory automation, IT services, education & training, FMCG, and global trade.",
          "Our approach combines innovation, technology, and domain expertise to deliver long-term value to our partners.",
          "Founded and led by Mr. Bhartendu Bhushan since 2015, the group has grown with clarity, discipline, and vision.",
          "Under his leadership, SUSCOM expanded into real estate development and social welfare initiatives.",
          "We are proud contributors to India’s progress, focusing on sustainable growth and skill development."
        ]}
      />

      {/* VISION */}
      <InfoSection
        id="vision"
        title="Our Vision"
        alt
        items={[
          "To serve society through Gau Seva (गौ सेवा) as part of our cultural and spiritual responsibility.",
          "Provide quality education to underprivileged and orphaned children to empower future generations.",
          "Support elderly citizens through shelter, food, and care initiatives.",
          "Promote environmental sustainability by plantation and green initiatives.",
          "Expand our operational presence across major Indian states.",
          "Establish SUSCOM Group as a respected Indian multinational organization by 2035."
        ]}
      />

      {/* WHAT WE DO */}
      <WorkSection />

      {/* HOW WE WORK */}
      <ProcessSection />
    </>
  );
};

export default AboutUs;
