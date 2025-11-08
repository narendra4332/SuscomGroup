import "./OfficeSection.css";
import { User } from "lucide-react";

export default function ContactPerson({ name, role, phone }) {
  return (
    <div className="contact-person">
      <span className="contact-icon">  <User className="contact-icon" size={22} strokeWidth={1.6} /></span>
      <div>
        <p className="contact-name">{name}</p>
        <p className="contact-role">{role}</p>
        <p className="contact-phone">{phone}</p>
      </div>
    </div>
  );
}
