import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Talent Acquisition Lead",
      company: "TechNova",
      review:
        "SubmitSafe completely eliminated duplicate candidate submissions and improved transparency across our hiring pipeline.",
    },
    {
      name: "Michael Chen",
      role: "Recruitment Manager",
      company: "FutureWorks",
      review:
        "The verification process is seamless. Recruiters and clients now trust every submission with confidence.",
    },
    {
      name: "Priya Sharma",
      role: "HR Director",
      company: "GlobalHire",
      review:
        "The candidate fingerprint system has transformed how we manage submissions and compliance.",
    },
  ];

  return (
    <section
      className="testimonials-section"
      id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-tag">
            Testimonials
          </span>

          <h2>
            Loved by
            <span> recruiters & clients</span>
          </h2>

          <p>
            Organizations trust SubmitSafe to
            deliver secure, transparent, and
            verified recruitment workflows.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div
              className="testimonial-card"
              key={index}
            >
              <div className="quote-icon">
                ❝
              </div>

              <p className="review">
                {item.review}
              </p>

              <div className="testimonial-user">
                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>
                    {item.role} • {item.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;