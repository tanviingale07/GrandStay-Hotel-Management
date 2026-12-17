
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setSubmitted(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!/^[a-zA-Z ]{2,50}$/.test(name)) {
      alert("Enter a valid name with at least 2 letters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (subject.length < 3 || subject.length > 100) {
      alert("Subject must contain 3 to 100 characters.");
      return;
    }

    if (message.length < 10) {
      alert("Message must contain at least 10 characters.");
      return;
    }

    if (message.length > 1000) {
      alert("Message cannot exceed 1000 characters.");
      return;
    }

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  }

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="section-subtitle">GET IN TOUCH</p>
        <h1 className="section-title">Contact Us</h1>
        <p className="text-muted">
          Have a question? We'd love to hear from you.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-5">
          <div className="contact-info h-100">
            <h3>Get In Touch</h3>
            <p>We are always happy to help our guests.</p>
            <hr />
            <p><strong>Address</strong><br />Pune, Maharashtra</p>
            <p><strong>Phone</strong><br />+91 9423978030</p>
            <p><strong>Email</strong><br />tanviingale07@gmail.com</p>
            <p><strong>Opening Hours</strong><br />Available 24 hours</p>
          </div>
        </div>

        <div className="col-md-7">
          <div className="form-card">
            <h3 className="mb-4">Send Us a Message</h3>

            {submitted && (
              <div className="alert alert-success">
                Thank you! Your message has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength="2"
                  maxLength="50"
                  pattern="[A-Za-z ]+"
                  title="Only letters and spaces are allowed."
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input
                  className="form-control"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  minLength="3"
                  maxLength="100"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  minLength="10"
                  maxLength="1000"
                />
              </div>

              <button className="btn btn-gold" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
