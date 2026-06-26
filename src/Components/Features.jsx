import "./Features.css";

import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Features() {
  const featuresRef = useRef(null);

  useEffect(() => {
  if (!featuresRef.current) return;

  const ctx = gsap.context(() => {
    gsap.from(".feature-card", {
      opacity: 0,
      y: 80,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",

      scrollTrigger: {
        trigger: featuresRef.current,
        start: "top 80%",
      },
    });
  }, featuresRef);

  return () => ctx.revert();
}, []);

  const features = [
    {
      title: "Candidate Fingerprint",
      description:
        "SubmitSafe combines candidate email, phone number, and resume into a unique digital fingerprint for secure identification.",
      tags: [
        "SHA-256 Hashing",
        "Deduplication",
        "PII Protection",
      ],
    },
    {
      title: "Pre-Submission Verification",
      description:
        "Every submission is checked against the registry before reaching a client, preventing duplicates instantly.",
      tags: [
        "Real-Time Lookup",
        "Registry Match",
        "Instant Decision",
      ],
    },
    {
      title: "Submission Lock",
      description:
        "Once submitted, candidates are automatically locked to avoid duplicate recruiter submissions.",
      tags: [
        "Auto Lock",
        "Conflict Prevention",
        "Audit Trail",
      ],
    },
    {
      title: "Event Registry",
      description:
        "Every action is recorded in an append-only registry providing complete transparency and traceability.",
      tags: [
        "Event Sourcing",
        "Immutable Records",
        "History Tracking",
      ],
    },
    {
      title: "Cooling Period",
      description:
        "Protect recruiter relationships with configurable cooling periods before candidates become available again.",
      tags: [
        "Fair Access",
        "Priority Protection",
        "Automation",
      ],
    },
  ];

  return (
    <section
      className="features-section"
      id="features"
      ref={featuresRef}
    >
      <div className="container">
        <div className="features-header">
          <span className="section-tag">
            Core Platform
          </span>

          <h2>
            How SubmitSafe protects
            <span> every submission</span>
          </h2>

          <p>
            Each feature works together as a
            complete verification pipeline —
            from identity to placement.
          </p>
        </div>

        <div className="features-container">
          {features.map((feature, index) => (
            <div
              className="feature-card"
              key={index}
            >
              <div className="feature-card-inner">

                {/* Front Side */}
                <div className="feature-front">
                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <div className="feature-tags">
                    {feature.tags.map((tag) => (
                      <span key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Back Side */}
                <div className="feature-back">
                  <h3>{feature.title}</h3>

                  <p>
                    Enterprise-grade candidate
                    verification with secure,
                    transparent and trusted
                    recruitment workflows.
                  </p>

                  <button className="learn-btn">
                    Learn More →
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;