import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" }); // clear form
      } else {
        setStatus("error");
        console.error("Server error:", data);
      }
    } catch (err) {
      console.error("Network error:", err);
      setStatus("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          required
          value={form.name}
          onChange={onChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Your Email"
          required
          value={form.email}
          onChange={onChange}
        />
      </div>

      <textarea
        name="message"
        placeholder="Your Message"
        rows="5"
        required
        value={form.message}
        onChange={onChange}
      />

      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="success">✅ Message sent successfully!</p>
      )}

      {status === "error" && (
        <p className="error">❌ Something went wrong. Please try again.</p>
      )}
    </form>
  );
};

export default ContactForm;
