// ! AI
import React, { useState } from "react";
import "./Contact.css";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {WWW
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="contact-page">
      {/* ================= HERO ================= */}

      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-tag">GET IN TOUCH</span>

          <h1>
            We'd love to
            <br />
            <span>hear from you.</span>
          </h1>

          <p>
            Have a question, suggestion or just want to say hello? We're always
            happy to hear from you.
          </p>
        </div>

        <div className="contact-hero-art">
          <div className="contact-main-circle">💬</div>

          <div className="contact-floating floating-one">📧</div>

          <div className="contact-floating floating-two">📞</div>

          <div className="contact-floating floating-three">❤️</div>
        </div>
      </section>

      {/* ================= CONTACT CARDS ================= */}

      <section className="contact-info-section">
        <div className="contact-info-heading">
          <span>CONTACT INFORMATION</span>

          <h2>We're here to help</h2>

          <p>Choose the easiest way to reach us.</p>
        </div>

        <div className="contact-info-grid">
          <div className="contact-info-card">
            <div className="contact-info-icon">📧</div>

            <h3>Email Us</h3>

            <p>Have a question? Drop us an email and we'll get back to you.</p>

            <a href="mailto:support@foodie.com">support@foodie.com</a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">📞</div>

            <h3>Call Us</h3>

            <p>Need quick assistance? We're happy to help.</p>

            <a href="tel:+911234567890">+91 12345 67890</a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">📍</div>

            <h3>Visit Us</h3>

            <p>Come say hello. We'd love to meet you.</p>

            <span>Hisar, Haryana, India</span>
          </div>
        </div>
      </section>

      {/* ================= FORM SECTION ================= */}

      <section className="contact-form-section">
        <div className="contact-form-wrapper">
          <div className="form-intro">
            <span className="section-label">SEND US A MESSAGE</span>

            <h2>
              Let's start a
              <br />
              <span>conversation.</span>
            </h2>

            <p>
              Whether you have feedback, a question, or an idea you'd like to
              share, fill out the form and we'll get back to you.
            </p>

            <div className="form-note">
              <div className="form-note-icon">💡</div>

              <div>
                <strong>We value your feedback</strong>

                <p>Your suggestions help us make the experience better.</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted && (
              <div className="success-message">
                <span>✓</span>

                <div>
                  <strong>Message sent successfully!</strong>

                  <p>Thanks for reaching out. We'll get back to you soon.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>

                  <option value="general">General Inquiry</option>

                  <option value="feedback">Feedback</option>

                  <option value="restaurant">Restaurant Related</option>

                  <option value="technical">Technical Issue</option>

                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Message</label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="send-message-btn">
                Send Message
                <span>→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="faq-section">
        <div className="faq-heading">
          <span>FAQ</span>

          <h2>Frequently asked questions</h2>

          <p>Here are some answers to common questions.</p>
        </div>

        <div className="faq-grid">
          <details className="faq-item">
            <summary>How can I place an order?</summary>

            <p>
              Browse the restaurants available in your area, select your
              favorite dishes and add them to your cart. Once you're ready,
              proceed to checkout.
            </p>
          </details>

          <details className="faq-item">
            <summary>Can I cancel my order?</summary>

            <p>
              Order cancellation depends on the current status of your order.
              Check your order details for the available options.
            </p>
          </details>

          <details className="faq-item">
            <summary>How can I give feedback?</summary>

            <p>
              You can use the contact form on this page to share your feedback,
              suggestions or report an issue.
            </p>
          </details>

          <details className="faq-item">
            <summary>How do I contact support?</summary>

            <p>
              You can reach our support team through email or phone using the
              contact information provided above.
            </p>
          </details>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="contact-cta">
        <div className="contact-cta-content">
          <span>STILL HUNGRY?</span>

          <h2>
            Great food is just
            <br />a few clicks away.
          </h2>

          <Link to={"/"}>
            <button className="contact-cta-btn">Explore Restaurants →</button>
          </Link>
        </div>

        <div className="cta-food">🍔</div>
      </section>
    </div>
  );
};

export default Contact;
