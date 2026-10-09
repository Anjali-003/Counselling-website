"use client";

export default function ContactForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(
      "Thank you for your message. This is a demonstration — the form has not been connected to an email service. We will set up live delivery before launch."
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
    >
      <div>
        <label className="form-label" htmlFor="contact-name">Full Name *</label>
        <input id="contact-name" type="text" className="form-input" placeholder="Your name" required />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-email">Email Address *</label>
        <input id="contact-email" type="email" className="form-input" placeholder="you@example.com" required />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" type="text" className="form-input" placeholder="What is this about?" />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-message">Message *</label>
        <textarea
          id="contact-message"
          className="form-input"
          rows={5}
          placeholder="How can we help you?"
          required
          style={{ resize: "vertical" }}
        />
      </div>
      <div
        style={{
          background: "#fff8e1",
          border: "1px solid #ffe082",
          borderRadius: "8px",
          padding: "0.75rem 1rem",
          fontSize: "0.82rem",
          color: "#795548",
        }}
      >
        ℹ️ <strong>Note:</strong> This contact form is not yet connected to an email service. For enquiries, please use the phone or email details.
      </div>
      <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
        Send Message
      </button>
    </form>
  );
}
