import AboutSection from "../../components/AboutSection";

const AboutSepl = () => {
  return (
    <AboutSection
      title="Who Are We"
      description={
        <p>
          <strong>SUSCOM ELECTROMECHANICAL PVT. LTD.</strong> is a top leading
          manufacturer, distributor and importer for all types of connectors,
          cable assemblies and data-signal converters and many more. It’s known
          for reliable sources of industrial automation, power electronics
          solutions, data solutions, and cable assemblies — i.e., power cable,
          encoder cable, interface cable, CNC cables and tailor-made
          connectivity solutions with best price assurance and fastest delivery
          across the world.
        </p>
      }
      icon="fas fa-globe"
      cards={[
        {
          heading: "What We Do",
          items: [
            "Custom cable harness manufacturing",
            "Power & signal cable assemblies",
            "CNC, automation & industrial wiring",
            "Connector integration & termination",
            "High-flex & multi-core cables",
            "Prototype to bulk production",
            "Quality-tested & ready-to-install",
          ],
        },
        {
          heading: "We Deal In",
          items: [
            "Omron",
            "Fuzee",
            "Mustivisi",
            "Yaskawa",
            "Schneider Electric",
            "Siemens",
            "Phoenix Contact",
            "ABB",
            "Molex",
            "LAPP Cables",
            "Delta Electronics",
            "Panasonic",
            "Allen-Bradley",
          ],
        },
        {
          heading: "Our Product Range",
          items: [
            "Connectors (All Types)",
            "Data-Signal Converters",
            "Power Cables",
            "Encoder Cables",
            "CNC Interface Cables",
            "Tailor-Made Assemblies",
            "Industrial Automation Products",
          ],
        },
      ]}
    />
  );
};

export default AboutSepl;