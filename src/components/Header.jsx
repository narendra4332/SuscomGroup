import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaBuilding,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";
import Logo from "./Images/sg-logo.png";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <header className={`header ${isHomePage ? "home-header" : "inner-header"}`}>
      <div className="header-container">
        <Link to="/" className="brand">
          <img
            src={Logo}
            alt="SUSCOM Group of Companies Logo"
            className="logo"
          />

          {/* <h1 className="brand-name">Suscom Group</h1> */}
        </Link>

        <nav className="nav">
          <button
            className={`hamburger ${open ? "active" : ""}`}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`menu ${open ? "open" : ""}`}>
            <li>
              <Link to="/" onClick={() => setOpen(false)}>
                <FaHome /> Home
              </Link>
            </li>

            <li>
              <Link to="/about" onClick={() => setOpen(false)}>
                <FaInfoCircle /> About
              </Link>
            </li>

            <li
              className={`dropdown ${dropdownOpen ? "show" : ""}`}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="dropdown-toggle">
                <FaBuilding /> Group of Companies{" "}
                <FaChevronDown className="chevron" />
              </div>

              <ul className="dropdown-menu">
                <li>
                  <Link to="/sepl" onClick={() => setOpen(false)}>
                    Suscom Electromechnical Pvt. Ltd.
                  </Link>
                </li>
                <li>
                  <Link to="/Ses" onClick={() => setOpen(false)}>
                    Suscom Energy Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/SuscomAgro" onClick={() => setOpen(false)}>
                    Suscom Agro Foods
                  </Link>
                </li>
                <li>
                  <Link to="/Sit" onClick={() => setOpen(false)}>
                    Suscom IT
                  </Link>
                </li>
                <li>
                  <Link to="/SuscomInfra" onClick={() => setOpen(false)}>
                    Suscom Infra
                  </Link>
                </li>
                <li>
                  <Link to="/SusmechEntpri" onClick={() => setOpen(false)}>
                    Susmech Enterprise
                  </Link>
                </li>
                <li>
                  <Link to="/SuscomAcademy" onClick={() => setOpen(false)}>
                    Suscom Academy
                  </Link>
                </li>
                <li>
                  <Link to="/Sits" onClick={() => setOpen(false)}>
                    Sidesh Infro-Tech
                  </Link>
                </li>
                <li>
                  <Link to="/SuscomFoundation" onClick={() => setOpen(false)}>
                    Suscom Foundation
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/contact" onClick={() => setOpen(false)}>
                <FaEnvelope /> Contact
              </Link>
            </li>
          </ul>
        </nav>

        <Link to="/contact">
          <button className="cta-btn">Request Quote</button>
        </Link>
      </div>
    </header>
  );
}

export default Header;
