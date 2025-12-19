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
import { useNavigate } from "react-router-dom";   // ✅ ADD THIS
import "./CompanyCard.css";

const companies = [
  {
    icon: FaBatteryHalf,
    title: "SUSCOM ELECTROMECHNICAL PVT. LTD.",
    link: "/Sepl",
  },
  { icon: FaSolarPanel, title: "SUSCOM ENERGY SOLUTIONS", link: "/Ses" },
  { icon: FaLeaf, title: "SUSCOM AGRO FOODS PROCESSING UNIT", link:"/SuscomAgro"},
  { icon: FaServer, title: "SUSCOM INFORMATION TECHNOLOGY",link:"Sit" },
  { icon: FaIndustry, title: "SIDESH INFO-TECH SYSTEM",link:"Sits" },
  { icon: FaTools, title: "SUSMECH ENTERPRISE",link:"SusmechEnrpri" },
  { icon: FaUniversity, title: "SUSCOM ACADEMY",link:"SuscomAcademy" },
  { icon: FaHandsHelping, title: "SUSCOM FOUNDATION",link:"SuscomFoundation" },
  { icon: FaBuilding, title: "SUSCOM INFRASTRUCTURE",link:"SuscomInfra" },
];

const CompanyCard = () => {
  const navigate = useNavigate();   // ✅ FIXED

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
                <div
                  className="company-card-containt"
                  onClick={() => c.link && navigate(c.link)}  // ✅ WORKING
                  style={{ cursor: c.link ? "pointer" : "default" }}
                >
                  <div className="icon-wrapper">
                    <c.icon className="icon" />
                  </div>

                  <h2 className="company-title">{c.title}</h2>

                  <a className="company-link">
                    {c.link ? "Explore" : "Coming Soon"}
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
