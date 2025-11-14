import AboutSection from "../../components/AboutSection";

const AboutSusmech = () => {
  return (
    <AboutSection
      title="Who Are We"
      description={
        <p>
          <strong>Susmech Enterprises</strong> is a trusted provider of
          precision engineering, CNC machining, and mechanical component
          manufacturing. We deliver high-quality industrial parts designed for
          reliability, performance, and long-term durability — supporting
          various sectors like automotive, engineering, manufacturing, and
          industrial machinery. Our goal is to provide accurate, custom-made
          mechanical solutions that help industries operate smoothly and
          efficiently.
        </p>
      }
      icon="fas fa-cogs"
      cards={[
        {
          heading: "Our Services",
          items: [
            "Precision CNC Machining",
            "Custom Mechanical Fabrication",
            "Industrial Machinery Parts Manufacturing",
            "Automotive Components Production",
            "Metal Cutting & Shaping Solutions",
            "Custom Tooling & Fixture Design",
            "High-Accuracy Component Assembly",
            "Mechanical Maintenance & Support",
          ],
        },
        {
          heading: "Why Choose Us",
          items: [
            "High-Precision Manufacturing",
            "Advanced CNC & Mechanical Setup",
            "Skilled Technical Workforce",
            "Durable & Reliable Product Output",
            "Strict Quality Control Standards",
            "On-Time Delivery Commitment",
          ],
        },
        {
          heading: "Our Process",
          items: [
            "Requirement Study",
            "CAD Designing",
            "Material Selection",
            "Machining & Fabrication",
            "Quality Checking",
            "Delivery & Support",
          ],
        },
      ]}
    />
  );
};

export default AboutSusmech;
