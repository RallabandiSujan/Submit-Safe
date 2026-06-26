import "./Trust.css";

import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  HiShieldCheck,
  HiEye,
  HiMagnifyingGlass,
  HiClipboardDocumentList,
  HiLockClosed,
} from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

function Trust() {

  const trustRef = useRef(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".trust-header", {
        scrollTrigger: {
          trigger: ".trust-header",
          start: "top 85%",
        },

        y: 60,
        opacity: 0,

        duration: 1.2,

        ease: "power4.out",
      });

      gsap.from(".trust-card", {
        scrollTrigger: {
          trigger: ".trust-grid",
          start: "top 80%",
        },

        y: 80,
        opacity: 1,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });

      gsap.to(".trust-icon", {
        y: -7,

        duration: 2,

        repeat: -1,

        yoyo: true,

        ease: "sine.inOut",

        stagger: 0.15,
      });

    }, trustRef);

    return () => ctx.revert();

  }, []);

  const trustData = [
    {
      title: "Trust",
      icon: <HiShieldCheck />,
      description:
        "A single verified fingerprint per candidate means every party works from the same source of truth.",
    },
    {
      title: "Transparency",
      icon: <HiEye />,
      description:
        "Recruiters and candidates see the same submission history with complete visibility.",
    },
    {
      title: "Duplicate Prevention",
      icon: <HiMagnifyingGlass />,
      description:
        "Pre-submission checks compare every new application against the registry in real time.",
    },
    {
      title: "Candidate Visibility",
      icon: <HiClipboardDocumentList />,
      description:
        "Candidates can track exactly where, when, and by whom they have been submitted.",
    },
    {
      title: "Background Verification",
      icon: <HiLockClosed />,
      description:
        "Integrated BGV workflows issue tamper-proof certificates once checks are completed.",
    },
  ];

  return (
    <section
      className="trust-section"
      id="about"
      ref={trustRef}
    >
      <div className="container">

        <div className="trust-header">

          <span className="section-tag">
            Why SubmitSafe
          </span>

          <h2>
            Built on a foundation of
            <span> verifiable trust</span>
          </h2>

          <p>
            Every interaction inside SubmitSafe —
            from the first candidate submission
            to the final background check —
            is anchored to a verified identity
            and transparent event history.
          </p>

        </div>

        <div className="trust-grid">

          {trustData.map((item, index) => (

            <div
              className="trust-card"
              key={index}
            >

              <div className="trust-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Trust;