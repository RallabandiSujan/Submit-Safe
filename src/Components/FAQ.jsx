import { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is SubmitSafe?",
      answer:
        "SubmitSafe is a candidate verification and submission management platform that prevents duplicate submissions and ensures transparency across the recruitment process.",
    },
    {
      question: "How does candidate fingerprinting work?",
      answer:
        "The platform generates a unique digital fingerprint using candidate information such as email, phone number, and resume data to identify duplicates securely.",
    },
    {
      question: "Can candidates track their submissions?",
      answer:
        "Yes. Candidates have complete visibility into where and when they have been submitted and by which recruiter.",
    },
    {
      question: "How does SubmitSafe prevent duplicate submissions?",
      answer:
        "Every submission is checked against the registry in real time before it reaches a client. If a duplicate exists, the submission is blocked instantly.",
    },
    {
      question: "Is the platform secure?",
      answer:
        "Absolutely. SubmitSafe uses encrypted storage, secure authentication, audit logs, and verification mechanisms to ensure data integrity and security.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(
      activeIndex === index ? null : index
    );
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-header">
          <span className="section-tag">
            Frequently Asked Questions
          </span>

          <h2>
            Everything you need to
            <span> know</span>
          </h2>

          <p>
            Find answers to the most common
            questions about SubmitSafe and
            its verification process.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                activeIndex === index
                  ? "active"
                  : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() =>
                  toggleFAQ(index)
                }
              >
                <span>
                  {faq.question}
                </span>

                <span className="faq-icon">
                  {activeIndex === index
                    ? "−"
                    : "+"}
                </span>
              </button>

              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;