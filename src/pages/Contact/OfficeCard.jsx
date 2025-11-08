import "./OfficeSection.css";
import ContactPerson from "./ContactPerson";

export default function OfficeCard({ office, mapUrl, people }) {
  return (
    <div className="office-card">
      <div className="office-map">
        <iframe
          src={mapUrl}
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
      <div className="office-details">
        <h3 className="office-name">{office.name}</h3>
        <p className="office-address">{office.address}</p>

        {people.map((person, index) => (
          <ContactPerson key={index} {...person} />
        ))}
      </div>
    </div>
  );
}
