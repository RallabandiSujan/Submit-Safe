import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./BackgroundAnimation.css";

export default function BackgroundAnimation() {
  const particlesRef = useRef([]);

  useEffect(() => {
    particlesRef.current.forEach((particle, i) => {
      gsap.to(particle, {
        y: `random(-120,120)`,
        x: `random(-80,80)`,
        duration: 5 + Math.random() * 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.05,
      });
    });

    gsap.to(".wave-1", {
      x: 150,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".wave-2", {
      x: -150,
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".bg-glow", {
      scale: 1.2,
      opacity: 0.7,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="background-animation">

      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>

      <svg className="wave wave-1">
        <path
          d="M0 80 C200 20 400 140 800 80"
          stroke="#00e5ff"
          fill="none"
          strokeWidth="2"
        />
      </svg>

      <svg className="wave wave-2">
        <path
          d="M0 100 C250 40 500 160 900 100"
          stroke="#ff4dff"
          fill="none"
          strokeWidth="2"
        />
      </svg>

      {[...Array(100)].map((_, i) => (
        <span
          key={i}
          ref={(el) => (particlesRef.current[i] = el)}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}