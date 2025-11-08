import React from "react";
import {
  FaBatteryHalf,
  FaSolarPanel,
  FaLeaf,
  FaIndustry,
  FaServer,
  FaTools,
  FaUniversity,
  FaHandsHelping,
  FaBuilding,
} from "react-icons/fa";
import "./CompanyCard.css";

const companies = [
  { icon: FaBatteryHalf, title: "SUSCOM ELECTROMECHNICAL PVT. LTD." },
  { icon: FaSolarPanel, title: "SUSCOM ENERGY SOLUTIONS" },
  { icon: FaLeaf, title: "SUSCOM AGRO FOODS PROCESSING UNIT" },
  { icon: FaServer, title: "SUSCOM INFORMATION TECHNOLOGY" },
  { icon: FaIndustry, title: "SIDESH INFO-TECH SYSTEM" },
  { icon: FaTools, title: "SUSMECH ENTERPRISE" },
  { icon: FaUniversity, title: "SUSCOM ACADEMY" },
  { icon: FaHandsHelping, title: "SUSCOM FOUNDATION" },
  { icon: FaBuilding, title: "SUSCOM INFRASTRUCTURE" },
];

const CompanyCard = () => {
  return (
    <section className="circular-section">
      <div className="center-circle">
        <h3>SUSCOM SUDARSHAN</h3>
      </div>

      <div className="circle-container">
        {companies.map((c, i) => {
          const angle = (360 / companies.length) * i;
          return (
            <div
              key={i}
              className="circle-item"
              style={{
                transform: `rotate(${angle}deg) translate(var(--circle-distance)) rotate(-${angle}deg)`,
              }}
            >
              <div className="company-card">
                <div className="company-card-containt">
                  <div className="icon-wrapper">
                    <c.icon className="icon" />
                  </div>
                  <h2 className="company-title">{c.title}</h2>
                  <a href="#" className="company-link">
                    Explore
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CompanyCard;
