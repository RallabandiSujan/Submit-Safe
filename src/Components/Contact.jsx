import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-wrapper">
          {/* Left Side */}
          <div className="contact-info">
            <span className="section-tag">
              Contact Us
            </span>

            <h2>
              Let's build a more
              <span> trusted hiring process</span>
            </h2>

            <p>
              Have questions about SubmitSafe?
              Want to schedule a demo or discuss
              your recruitment workflow?
              We'd love to hear from you.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span>📧</span>
                <div>
                  <h4>Email</h4>
                  <p>hello@submitsafe.com</p>
                </div>
              </div>

              <div className="contact-item">
                <span>📞</span>
                <div>
                  <h4>Phone</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="contact-item">
                <span>📍</span>
                <div>
                  <h4>Location</h4>
                  <p>Hyderabad, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="contact-form-card">
            <form>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Full Name"
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Email Address"
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  placeholder="Company Name"
                />
              </div>

              <div className="input-group">
                <textarea
                  rows="5"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-btn"
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;