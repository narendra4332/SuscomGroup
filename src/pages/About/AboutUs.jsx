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
      <HeroSection scrollToSection={scrollToSection} />
      <InfoSection
        id="who"
        title="Who We Are"
        items={[
          "Suscom Group is a dynamic, forward-thinking, and diversified organization with a strong presence across key industries.",
          "We operate in industrial automation, factory automation, electrical wires & cables, global import/export, IT services, education & training, and FMCG.",
          "Combining expertise, innovation, and technology, we create lasting value for clients worldwide.",
          "Our founder, Mr. Bhartendu Bhushan, has led the organization since 2015 with clarity, vision, and dedication.",
          "Under his leadership, Suscom Group expanded into Real Estate and Social Welfare Projects.",
          "We are proud contributors to India’s growth — driving innovation, skill development, and sustainable progress."
        ]}
      />
      <InfoSection
        id="vision"
        title="Our Vision"
        alt
        items={[
          "To promote Gau Seva (गौ सेवा) as part of our spiritual and cultural responsibility.",
          "Provide education to 150 orphaned and underprivileged students, building a brighter future.",
          "Support 50 elderly individuals with shelter and food through ashrams and old-age homes.",
          "Plant 300 trees to foster sustainability and environmental balance.",
          "Establish 10 registered offices across Indian states including MP, Gujarat, Haryana, Maharashtra, UP, and more.",
          "Become a leading Indian Multinational Corporation (MNC) by 2035, rooted in service and innovation."
        ]}
      />
      <WorkSection />
      <ProcessSection />
    </>
  );
};

export default AboutUs;
