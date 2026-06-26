import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import FingerprintSVG from "./FingerprintSVG";
import "./Hero.css";

gsap.registerPlugin(MotionPathPlugin);

function Hero() {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ====================
      // Fingerprint Draw
      // ====================

      gsap.utils.toArray(".fp-line").forEach((line) => {
        const length = line.getTotalLength();

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const fingerprintTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.5,
      });

      fingerprintTl.to(".fp-line", {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.03,
        ease: "power2.inOut",
      });

      // ====================
      // Scan Beam
      // ====================

      gsap.fromTo(
        ".scan-line",
        {
          y: -230,
          opacity: 0.7,
        },
        {
          y: 230,
          opacity: 1,
          duration: 2.5,
          repeat: -1,
          ease: "sine.inOut",
        }
      );

      // ====================
      // Core Pulse
      // ====================

      gsap.to(".core-pulse", {
        scale: 1.25,
        opacity: 1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // ====================
      // Floating Particles
      // ====================

      gsap.utils.toArray(".particle").forEach((particle) => {
        gsap.to(particle, {
          y: -40,
          opacity: 0,
          duration: gsap.utils.random(2, 4),
          repeat: -1,
          ease: "power2.out",
          delay: gsap.utils.random(0, 2),
        });
      });

      // ====================
      // Floating Cards
      // ====================

      gsap.to(".top-card", {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".right-card", {
        y: 12,
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".bottom-card", {
        y: -10,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // ====================
      // Glow Orb
      // ====================

      gsap.to(".energy-bg", {
        scale: 1.15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={containerRef}>
      <div className="hero-left">

        <span className="hero-badge">
          Trusted Recruitment Platform
        </span>

        <h1>
          One Candidate.
          <span> One Submission.</span>
          Total Trust.
        </h1>

        <p>
          Eliminate duplicate candidate submissions
          with secure identity verification and
          complete recruiter transparency.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Start Free Trial
          </button>

          <button className="secondary-btn">
            Watch Demo
          </button>
        </div>
      </div>

      <div className="hero-right">

        <div className="biometric-container">

          <div className="energy-bg"></div>

          <div className="core-pulse"></div>

          <div className="scan-line"></div>

          <FingerprintSVG />

          {/* Particles */}

          <span className="particle p1"></span>
          <span className="particle p2"></span>
          <span className="particle p3"></span>
          <span className="particle p4"></span>
          <span className="particle p5"></span>
          <span className="particle p6"></span>
          <span className="particle p7"></span>
          <span className="particle p8"></span>

          {/* Floating HUD Cards */}

          <div className="floating-card card-top">
            <h4>AI Verification</h4>
            <p>Scanning...</p>
          </div>

          <div className="floating-card card-right">
            <h4>Match Score</h4>
            <p>99.8%</p>
          </div>

          <div className="floating-card card-bottom">
            <h4>Identity Secure</h4>
            <p>Biometric Verified</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;