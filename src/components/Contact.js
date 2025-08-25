
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser"; // npm i @emailjs/browser
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,   // e.g. service_odomk8h
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,  // e.g. template_p6xyrmm
        formRef.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY    // your public key
      )
      .then(() => {
        setMsg("✅ Message sent successfully!");
        formRef.current?.reset();
      })
      .catch((err) => {
        setMsg("❌ Failed to send: " + (err?.text || err?.message || "Unknown error"));
      })
      .finally(() => setLoading(false));
  };

  return (
    <AnimatedSection id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>

        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
          {/* Spam honeypot (bots will fill this) */}
          <input type="text" name="bot_field" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />

          <div className="form-group">
            <label>Name</label>
            {/* NOTE: these names must match your EmailJS template variables: {{name}}, {{email}}, {{message}} */}
            <input type="text" name="name" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" required />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea name="message" rows="5" required />
          </div>

          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send"}
          </button>
        </form>

        {msg && (
          <p className={`status-message ${msg.startsWith("✅") ? "success" : "error"}`} aria-live="polite">
            {msg}
          </p>
        )}
      </div>
    </AnimatedSection>
  );
}
