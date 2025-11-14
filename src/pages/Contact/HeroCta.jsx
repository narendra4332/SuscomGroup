import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import "./HeroCta.css";

const ContactUs = () => {
  return (
    <section className="contact-section">
      <div className="content">
        <p className="subtitle">Get in Touch</p>
        <h2 className="title">
          Contact <span>Us</span>
        </h2>

        <div className="info-cards">
          <div className="card">
            <Mail size={40} className="icon" />
            <h3>Email</h3>
            <p>ceo@suscomenergy.in​</p>
          </div>

          <div className="card">
            <Phone size={40} className="icon" />
            <h3>Phone</h3>
            <p>+91 7697451009</p>
          </div>

          <div className="card">
            <MapPin size={40} className="icon" />
            <h3>Address</h3>
            <p>122-A,B Near D-Mart, Sagar High Street,Ayodhya Bypass Road,Bhopal (M.P.)</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
