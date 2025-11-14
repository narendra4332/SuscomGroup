import AboutSection from "../../components/AboutSection";

const AboutSes = () => {
  return (
    <AboutSection
      title="Who Are We"
      description={
        <p>
          <strong>SUSCOM ENERGY SOLUTIONS</strong> is a leading manufacturer,
          distributor, and importer for all types of connectors, cable assemblies,
          and data-signal converters. We specialize in industrial automation,
          power electronics, and data solution excellence — offering tailor-made
          cable assemblies with the fastest delivery and assured quality worldwide.
        </p>
      }
      icon="fas fa-industry"
      cards={[
        {
          heading: "What We Do",
          items: [
            "Cable assemblies (Power, Encoder, CNC)",
            "Industrial connectors & components",
            "Data-signal converters",
            "Custom wiring solutions",
            "Industrial automation products",
            "Power electronics support",
            "Fast & reliable global delivery",
          ],
        },
        {
          heading: "Our Customers",
          items: [
            "Indian Railways",
            "Tepsai",
            "Millennium Baby Care",
            "Prathiba",
            "Yaskawa",
            "Jindal Steel & Power",
            "NTPS",
            "Eicher",
            "Ganit Glow Happiness",
          ],
        },
        {
          heading: "OEM Partners",
          items: [
            "TATA",
            "Omron",
            "Fuzee",
            "Mustivisi",
            "Yaskawa",
            "Schneider Electric",
            "Siemens",
            "ABB",
            "Molex",
            "LAPP Cables",
            "Delta Electronics",
            "Panasonic",
            "Allen-Bradley",
            "Hummel",
            "Fanuc",
            "Amphenol Fci",
            "Igus",
            "Santone",
            "Mahindra",
          ],
        },
      ]}
    />
  );
};

export default AboutSes;
