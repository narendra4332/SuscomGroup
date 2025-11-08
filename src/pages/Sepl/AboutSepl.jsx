import React from "react";
import "./AboutSepl.css";

const AboutSepl = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-box who-we-are">
          <h2>Who Are We</h2>
          <p>
            <strong>SUSCOM ELECTROMECHANICAL PVT. LTD.</strong> is a top leading manufacturer,
            distributor and importer for all types of connectors, cable assemblies and
            data-signal converters and many more. It’s known for reliable sources of industrial
            automation, power electronics solutions, data solutions, and cable assemblies — i.e.,
            power cable, encoder cable, interface cable, CNC cables and tailor-made connectivity
            solutions with best price assurance and fastest delivery across the world.
          </p>
          <div className="about-icon">
            <i className="fas fa-globe"></i>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3>What We Do</h3>
            <ul>
              <li>Custom cable harness manufacturing</li>
              <li>Power & signal cable assemblies</li>
              <li>CNC, automation & industrial wiring</li>
              <li>Connector integration & termination</li>
              <li>High-flex & multi-core cables</li>
              <li>Prototype to bulk production</li>
              <li>Quality-tested & ready-to-install</li>
            </ul>
          </div>

          <div className="about-card">
            <h3>We Deals In</h3>
            <ul>
              <li>Omron</li>
              <li>Fuzee</li>
              <li>Mustivisi</li>
              <li>Yaskawa</li>
              <li>Schneider Electric</li>
              <li>Siemens</li>
              <li>Phoenix Contact</li>
              <li>ABB</li>
              <li>Molex</li>
              <li>LAPP Cables</li>
              <li>Delta Electronics</li>
              <li>Panasonic</li>
              <li>Allen-Bradley</li>
            </ul>
          </div>

          <div className="about-card">
            <h3>Our Products Range</h3>
            <ul>
              <li>Connectors (All Types)</li>
              <li>Data-Signal Converters</li>
              <li>Power Cables</li>
              <li>Encoder Cables</li>
              <li>CNC Interface Cables</li>
              <li>Tailor-Made Assemblies</li>
              <li>Industrial Automation Products</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSepl;
