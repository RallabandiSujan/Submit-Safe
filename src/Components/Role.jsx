import "./Role.css";
import { useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  HiOutlineUser,
  HiOutlineBriefcase,
  HiOutlineShieldCheck,
} from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

function Role({ darkMode }) {
  const roleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".roles-header", {
        opacity: 0,
        y: 100,
        scale: 0.8,
        filter: "blur(20px)",
        duration: 1.4,
        ease: "power3.out",
      });

      gsap.from(".role-card", {
        opacity: 0,
        y: 120,
        scale: 0.7,
        rotateY: 30,
        duration: 1.5,
        ease: "expo.out",

        stagger: {
          amount: 1,
          from: "center",
        },

        scrollTrigger: {
          trigger: ".roles-grid",
          start: "top 80%",
        },
      });

      gsap.from(".role-icon", {
        scale: 0,
        rotation: 360,
        duration: 1.2,
        stagger: 0.2,
        ease: "elastic.out(1,0.5)",
        delay: 0.4,
      });

      gsap.to(".role-card", {
        y: () => gsap.utils.random(-15, -8),
        duration: () => gsap.utils.random(2, 4),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.3,
          from: "random",
        },
      });

      const cards = document.querySelectorAll(".role-card");

      cards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();

          const x =
            e.clientX -
            rect.left -
            rect.width / 2;

          const y =
            e.clientY -
            rect.top -
            rect.height / 2;

          gsap.to(card, {
            rotateY: x / 20,
            rotateX: -y / 20,
            duration: 0.4,
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
          });
        });
      });

    }, roleRef);

    return () => ctx.revert();
  }, []);

  const roles = [
    {
      icon: <HiOutlineUser />,
      title: "Candidate",
      description:
        "Track applications, monitor submissions, and maintain a verified digital identity.",
    },
    {
      icon: <HiOutlineBriefcase />,
      title: "Recruiter",
      description:
        "Submit candidates with confidence, eliminate duplicates, and improve hiring efficiency.",
    },
    {
      icon: <HiOutlineShieldCheck />,
      title: "Administrator",
      description:
        "Manage verification workflows, governance, compliance, and platform operations.",
    },
  ];

  return (
    <section
      className={`roles-section ${
        darkMode ? "dark" : "light"
      }`}
      id="roles"
      ref={roleRef}
    >

      <div className="roles-header">
        <span className="roles-tag">
          Platform Roles
        </span>

        <h2>
          Designed For
          <span>
            {" "}
            Every Stakeholder
          </span>
        </h2>

        <p>
          A unified platform empowering
          candidates, recruiters, and
          administrators with complete
          transparency and trust.
        </p>
      </div>

      <div className="roles-grid">
        {roles.map((role, index) => (
          <div
            className="role-card"
            key={index}
          >
            <div className="role-icon">
              {role.icon}
            </div>

            <h3>{role.title}</h3>

            <p>{role.description}</p>

            <button>
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Role;