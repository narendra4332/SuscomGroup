import "./OfficeSection.css";
import OfficeCard from "./OfficeCard";

export default function OfficeSection({ country, offices }) {
  return (
    <section className="office-section">
      <h2 className="office-country">Our Offices</h2>
      <p className="office-country-name">{country}</p>
      {offices.map((office, index) => (
        <OfficeCard key={index} {...office} />
      ))}
    </section>
  );
}
