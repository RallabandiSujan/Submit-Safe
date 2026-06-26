import "./Footer.css";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
  FaGlobe,
} from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">

          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">S</div>
              <h2>SubmitSafe</h2>
            </div>

            <p>
              Secure candidate verification and
              submission management platform built
              to eliminate duplicate submissions
              and create trust across recruitment.
            </p>

            <div className="social-links">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter />
              </a>

              <a
                href="https://submitsafe.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGlobe />
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h3>Company</h3>

            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Product */}
          <div className="footer-column">
            <h3>Product</h3>

            <a href="#features">Verification</a>
            <a href="#features">Registry</a>
            <a href="#features">Analytics</a>
            <a href="#features">Reports</a>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h3>Support</h3>

            <a href="#faq">FAQ</a>
            <a href="/">Privacy Policy</a>
            <a href="/">Terms & Conditions</a>
            <a href="/">Help Center</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} SubmitSafe. All Rights Reserved.
          </p>

          <span>
            Built with React & ❤️
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;