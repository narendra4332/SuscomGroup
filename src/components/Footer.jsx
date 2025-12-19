import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
  const quickLinks = [
    "Home",
    "About Us",
    "Suscom Electromechnical Pvt. Ltd.",
    "Suscom Energy Solutions",
    "Suscom Agro Foods Processing Unit",
    "Suscom Information Technology",
    "Sidesh Info-Tech System",
    "Susmech Enterprise",
    "Suscom Academy",
    "Suscom Foundation",
    "Suscom Infrastructure",
    "Contact Us",
  ];

  const industries = [
    "Industrial Automation",
    "Factory Automation",
    "Servo Cables & Wires",
    "FMCG Manufacturing",
    "Information Technology",
    "Education",
    "Energy System",
    "Import & Export",
    "Real Estate & Infrastructure",
    "Electrical & Electronic System",
    "Robotic Applications",
    "Security Management & Devices",
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        {/* Column 1 - About */}
        <div>
          <h4>Suscom Group</h4>
          <p>
            Suscom Group is committed to excellence across diverse industries —
            from technology to manufacturing. Empowering progress with
            innovation and trust.
          </p>
          <p className="copyright">©2025 Suscom Group</p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <ul className="footer-list">
            {quickLinks.map((item, index) => (
              <li key={index}>
                <a href="#" className="footer-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 - Industries */}
        <div>
          <h4>Industries</h4>
          <ul className="footer-list">
            {industries.map((item, index) => (
              <li key={index}>
                <a href="#" className="footer-link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 - Contact */}
        <div>
          <h4>Get in touch</h4>
          <p>Registered Office: 122-A,B Near D-Mart, Sagar High Street,Ayodhya Bypass Road,Bhopal,462041</p>
          <p>Regional office: MSB-II201, Near Chimney, New Siyaganj, Indore (M.P.)</p>
          <p>Phone: +91 8087659549</p>
          <div className="social">
            <a
        href="https://www.instagram.com/sucomgroup/?hl=en"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram />
      </a>
      <a
        href="https://www.facebook.com/profile.php?id=61579779515977"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF />
      </a>
      <a
        href="https://x.com/SuscomGroup"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaTwitter />
      </a>
      <a
        href="https://www.linkedin.com/in/suscomgroup-sits-7a96a7382/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedinIn />
      </a>
          </div>

          {/* <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value;
              alert(`Thank you! ${email} has been subscribed (demo).`);
              e.target.reset();
            }}
            className="subscribe-form"
          >
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
            />
            <button type="submit">Subscribe</button>
          </form> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
