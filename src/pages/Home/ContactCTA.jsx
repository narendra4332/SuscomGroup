import "./ContactCTA.css";
function ContactCTA() {
  return (
    <div className="main-cta">
    <section id="contact" className="contact-cta">
      <div className="cta-box">
        <div>
          <h3>Ready to start your project?</h3>
          <p>Contact us for a free consultation and quote.</p>
        </div>
        <div className="cta-buttons">
          <a href="mailto:suscomgroup.sits2018@gmail.com?subject=Inquiry&body=Hello" className="btn btn-primary">Email Us</a>
          <a href="/contact" className="btn btn-outline">Request Call</a>
        </div>
      </div>
    </section>
    </div>
  );
}

export default ContactCTA;
