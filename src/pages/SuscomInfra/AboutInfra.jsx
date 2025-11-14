import AboutSection from "../../components/AboutSection";

const AboutInfra = () => {
  return (
    <AboutSection
      title="Who Are We"
      description={
        <p>
          <strong>Suscom Infra Solutions</strong> is a dedicated infrastructure
          service provider delivering industrial, electrical, and security setup
          solutions with precision and reliability. We support factories,
          warehouses, businesses, and institutions with cutting-edge
          infrastructure services — ensuring safety, compliance, and long-term
          performance. Our mission is to empower industries with seamless
          infrastructure execution backed by technology, experience, and trust.
        </p>
      }
      icon="fas fa-tools"
      cards={[
        {
          heading: "Our Services",
          items: [
            "Industrial Infrastructure Development",
            "Factory Setup & Automation Support",
            "Electrical & Power Line Installation",
            "Solar Energy Solutions",
            "CCTV & Security System Setup",
            "Networking & Server Room Setup",
            "Warehouse Electrical Planning",
            "Maintenance & Annual Service Contracts",
          ],
        },
        {
          heading: "Why Choose Us",
          items: [
            "Strong Technical Expertise",
            "Quality-First Execution",
            "Skilled On-Site Workforce",
            "Timely Project Delivery",
            "Safety-Focused Operations",
            "PAN-India Service Capability",
          ],
        },
        {
          heading: "Our Process",
          items: [
            "Requirement Study",
            "Planning & Blueprinting",
            "Material Procurement",
            "On-Site Execution",
            "Testing & Safety Checks",
            "Delivery & Maintenance Support",
          ],
        },
      ]}
    />
  );
};

export default AboutInfra;
