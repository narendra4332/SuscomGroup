import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaInfoCircle, FaBuilding, FaEnvelope, FaChevronDown } from "react-icons/fa";
import Logo from "./Images/SuscomGroupTpr.png";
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
          <img src={Logo} alt="Suscom Logo" className="logo" />
          <h1 className="brand-name">Suscom Group</h1>
        </Link>

        <nav className="nav">
          <button
            className={`hamburger ${open ? "active" : ""}`}
            onClick={() => setOpen(!open)}
          >
            <span></span><span></span><span></span>
          </button>

          <ul className={`menu ${open ? "open" : ""}`}>
            <li><Link to="/" onClick={() => setOpen(false)}><FaHome /> Home</Link></li>
            <li><Link to="/about" onClick={() => setOpen(false)}><FaInfoCircle /> About</Link></li>

            <li
              className={`dropdown ${dropdownOpen ? "show" : ""}`}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="dropdown-toggle">
                <FaBuilding /> Group of Companies <FaChevronDown className="chevron" />
              </div>
              <ul className="dropdown-menu">
                <li><Link to="/sepl">Suscom Electromechnical Pvt. Ltd.</Link></li>
                <li><Link to="/Ses">Suscom Energy Solutions</Link></li>
                <li><Link to="/SuscomAgro">Suscom Agro Foods</Link></li>
                <li><Link to="/Sit">Suscom IT</Link></li>
                <li><Link to="/SuscomInfra">Suscom Infra</Link></li>
                <li><Link to="/SusmechEntpri">Susmech Enterprise</Link></li>
                <li><Link to="/SuscomAcademy">Suscom Academy</Link></li>
                <li><Link to="/Sits">Sidesh Infro-Tech</Link></li>
                <li><Link to="/SuscomFoundation">Suscom Foundation</Link></li>
              </ul>
            </li>

            <li><Link to="/contact" onClick={() => setOpen(false)}><FaEnvelope /> Contact</Link></li>
          </ul>
        </nav>

        <Link to='/contact'><button className="cta-btn">Request Quote</button></Link>
      </div>
    </header>
  );
}

export default Header;
