
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 30, label: "Years of Experience" },
  { value: 10000, label: "Projects Delivered" },
  { value: 200, label: "Happy Clients" },
];

export default function About() {
  const sectionRef = useRef(null);
  const glassRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const reflectionRef = useRef(null);
  const cardRefs = useRef([]);
  const numberRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    let locked = false;
    let scrollPosition = 0;
    let oldOverflow = "";
    let oldBodyOverflow = "";

    // SCROLL LOCK

    const preventScroll = (e) => {
      if (locked && e.cancelable) {
        e.preventDefault();
      }
    };

    const preventKeys = (e) => {
      if (
        locked &&
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        e.preventDefault();
      }
    };

    const maintainPosition = () => {
      if (
        locked &&
        Math.abs(window.scrollY - scrollPosition) > 1
      ) {
        window.scrollTo(0, scrollPosition);
      }
    };

    const lockScroll = () => {
      if (locked) return;

      scrollPosition =
        section.getBoundingClientRect().top +
        window.scrollY;

      oldOverflow =
        document.documentElement.style.overflow;

      oldBodyOverflow =
        document.body.style.overflow;

      locked = true;

      window.lenis?.stop?.();

      window.scrollTo({
        top: scrollPosition,
        behavior: "instant",
      });

      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      window.addEventListener("wheel", preventScroll, {
        passive: false,
        capture: true,
      });

      window.addEventListener("touchmove", preventScroll, {
        passive: false,
        capture: true,
      });

      window.addEventListener("keydown", preventKeys);
      window.addEventListener("scroll", maintainPosition);
    };

    const unlockScroll = () => {
      if (!locked) return;

      locked = false;

      document.documentElement.style.overflow =
        oldOverflow;

      document.body.style.overflow =
        oldBodyOverflow;

      window.removeEventListener(
        "wheel",
        preventScroll,
        true
      );

      window.removeEventListener(
        "touchmove",
        preventScroll,
        true
      );

      window.removeEventListener(
        "keydown",
        preventKeys
      );

      window.removeEventListener(
        "scroll",
        maintainPosition
      );

      window.lenis?.start?.();
    };

    const ctx = gsap.context(() => {

      const glass = glassRef.current;
      const heading = headingRef.current;
      const description = descriptionRef.current;
      const cards = cardRefs.current;
      const reflection = reflectionRef.current;

      // INITIAL GLASS PANEL

      gsap.set(glass, {
        clipPath: "inset(3% 2% 87% 91% round 28px)",
        autoAlpha: 0,
      });

      gsap.set(heading, {
        autoAlpha: 0,
        y: 55,
        filter: "blur(12px)",
      });

      gsap.set(description, {
        autoAlpha: 0,
        y: 25,
        filter: "blur(8px)",
      });

      gsap.set(cards, {
        autoAlpha: 0,
        y: 65,
        scale: 0.94,
        filter: "blur(15px)",
      });

      gsap.set(reflection, {
        xPercent: 100,
        opacity: 0,
      });

      // MAIN AUTOMATIC ANIMATION

      const tl = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power3.inOut",
        },
        onComplete: unlockScroll,
      });

      // 01 — SMALL GLASS PANEL APPEARS
      // AT TOP RIGHT CORNER

      tl.to({}, {
        duration: 0.25,
      });

      tl.to(glass, {
        autoAlpha: 1,
        duration: 0.45,
      });

      // 02 — GLASS EXPANDS ACROSS PAGE

      tl.to(glass, {
        clipPath: "inset(2% 2% 2% 2% round 30px)",
        duration: 2.2,
        ease: "power4.inOut",
      });

      // 03 — GLASS SETTLES

      tl.to(glass, {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        duration: 0.65,
        ease: "power3.inOut",
      });

      // 04 — LIGHT REFLECTION

      tl.to(reflection, {
        opacity: 0.65,
        duration: 0.25,
      });

      tl.to(reflection, {
        xPercent: -130,
        duration: 1.5,
        ease: "power2.inOut",
      });

      tl.to(reflection, {
        opacity: 0,
        duration: 0.3,
      }, "-=0.3");

      // 05 — HEADING REVEAL

      tl.to(heading, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.85,
        ease: "power3.out",
      }, "-=0.65");

      // 06 — DESCRIPTION REVEAL

      tl.to(description, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.65,
        ease: "power3.out",
      }, "-=0.4");

      // 07 — GLASS CARDS REVEAL

      tl.to(cards, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.95,
        stagger: 0.2,
        ease: "power4.out",
      }, "-=0.15");

      // 08 — NUMBER COUNTING

      STATS.forEach((stat, index) => {

        const counter = {
          value: 0,
        };

        tl.to(counter, {
          value: stat.value,
          duration: 1.8,
          ease: "power2.out",

          onUpdate: () => {
            if (numberRefs.current[index]) {
              numberRefs.current[index].textContent =
                Math.round(counter.value)
                  .toLocaleString("en-US") + "+";
            }
          },
        }, index === 0 ? "counting" : "counting+=0.15");

      });

      // FINAL HOLD BEFORE SCROLL UNLOCK

      tl.to({}, {
        duration: 0.5,
      });

      // START ONLY WHEN ABOUT SECTION ARRIVES

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        once: true,

        onEnter: () => {

          if (
            window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches
          ) {
            tl.progress(1);
            return;
          }

          lockScroll();
          tl.play();
        },
      });

    }, section);

    return () => {
      ctx.revert();
      unlockScroll();
    };

  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="glass-about relative z-30 w-full h-[100svh] overflow-hidden"
    >

      <style>{`

        .glass-about {
          background: #FFFFFF;
          font-family: "Outfit", sans-serif;
        }

        /* MAIN GLASS PANEL */

        .about-glass-panel {
          position: absolute;
          inset: 0;
          overflow: hidden;

          background:
            linear-gradient(
              135deg,
              rgba(255,255,255,0.13),
              rgba(255,255,255,0.02)
            ),
            radial-gradient(
              ellipse at 90% 0%,
              #FF777B 0%,
              transparent 48%
            ),
            radial-gradient(
              ellipse at 0% 100%,
              #940B18 0%,
              transparent 55%
            ),
            #E21B23;

          border: 1px solid rgba(255,255,255,0.35);

          box-shadow:
            inset 0 1px 2px rgba(255,255,255,0.5),
            inset 0 -1px 2px rgba(0,0,0,0.1);

          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);

          will-change: clip-path;
          visibility: hidden;
        }

        /* GLASS REFLECTION */

        .about-glass-reflection {
          position: absolute;
          inset: -50%;
          z-index: 5;
          pointer-events: none;

          background: linear-gradient(
            115deg,
            transparent 40%,
            rgba(255,255,255,0.05) 45%,
            rgba(255,255,255,0.35) 50%,
            rgba(255,255,255,0.05) 55%,
            transparent 60%
          );
        }

        /* MAIN CONTENT ALIGNMENT */

        .about-glass-content {
          position: relative;
          z-index: 10;

          width: 100%;
          height: 100%;

          display: flex;
          flex-direction: column;
          justify-content: center;

          padding: 7vh 6vw;
        }

        /* HEADING */

        .about-glass-heading {
          font-family: "Space Grotesk", "Outfit", sans-serif;

          font-size: clamp(48px, 6.5vw, 110px);
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.065em;

          color: #FFFFFF;

          max-width: 850px;
          margin: 0;
          visibility: hidden;
        }

        /* DESCRIPTION */

        .about-glass-description {
          font-size: clamp(15px, 1.25vw, 21px);
          font-weight: 400;
          line-height: 1.65;

          color: rgba(255,255,255,0.85);

          max-width: 620px;
          margin-top: 24px;
          visibility: hidden;
        }

        /* CARDS GRID */

        .about-glass-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          margin-top: 7vh;
        }

        /* INDIVIDUAL GLASS CARDS */

        .about-glass-card {
          position: relative;
          overflow: hidden;

          min-height: clamp(190px, 34vh, 310px);

          display: flex;
          flex-direction: column;
          justify-content: flex-end;

          padding: clamp(22px, 2.6vw, 42px);

          border-radius: 30px;

          background: linear-gradient(
            145deg,
            rgba(255,255,255,0.82),
            rgba(255,255,255,0.38) 55%,
            rgba(255,255,255,0.48)
          );

          border: 1px solid rgba(255,255,255,0.7);

          backdrop-filter: blur(30px) saturate(130%);
          -webkit-backdrop-filter: blur(30px) saturate(130%);

          box-shadow:
            inset 0 1px 2px rgba(255,255,255,0.9),
            inset 0 -1px 2px rgba(255,255,255,0.2),
            0 18px 45px rgba(90,0,10,0.12);

          visibility: hidden;
          will-change: transform, opacity;
        }

        /* SOFT GLASS HIGHLIGHT */

        .about-glass-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 55%;

          background: linear-gradient(
            170deg,
            rgba(255,255,255,0.25),
            transparent 80%
          );

          pointer-events: none;
        }

        /* NUMBERS */

        .about-glass-number {
          position: relative;

          font-family: "Space Grotesk", "Outfit", sans-serif;
          font-size: clamp(40px, 5.1vw, 90px);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.07em;
          font-variant-numeric: tabular-nums;

          color: #000000;
          white-space: nowrap;
        }

        /* LABELS */

        .about-glass-label {
          position: relative;

          font-size: clamp(15px, 1.3vw, 21px);
          font-weight: 400;
          letter-spacing: -0.025em;
          line-height: 1.4;

          color: rgba(0,0,0,0.8);
          margin-top: 15px;
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 767px) {

          .about-glass-content {
            padding: 5vh 6vw;
          }

          .about-glass-heading {
            font-size: clamp(38px, 10vw, 65px);
          }

          .about-glass-description {
            font-size: 14px;
            margin-top: 14px;
            line-height: 1.5;
          }

          .about-glass-grid {
            grid-template-columns: 1fr;
            gap: 12px;
            margin-top: 4vh;
          }

          .about-glass-card {
            min-height: 0;
            padding: 18px 22px;
            border-radius: 22px;
          }

          .about-glass-number {
            font-size: clamp(35px, 10vw, 55px);
          }

          .about-glass-label {
            font-size: 15px;
            margin-top: 5px;
          }

        }

        @media (max-height: 650px) and (min-width: 768px) {

          .about-glass-heading {
            font-size: clamp(40px, 5vw, 80px);
          }

          .about-glass-grid {
            margin-top: 4vh;
          }

          .about-glass-card {
            min-height: 180px;
          }

        }

      `}</style>

      {/* EXPANDING GLASS PANEL */}

      <div
        ref={glassRef}
        className="about-glass-panel"
      >

        {/* MOVING LIGHT REFLECTION */}

        <div
          ref={reflectionRef}
          className="about-glass-reflection"
          aria-hidden="true"
        />

        {/* CONTENT */}

        <div className="about-glass-content">

          <h2
            ref={headingRef}
            className="about-glass-heading"
          >
            Experience that
            <br />
            speaks.
          </h2>

          <p
            ref={descriptionRef}
            className="about-glass-description"
          >
            Since 1994, Profiles has been bringing
            creative ideas to life through thoughtful
            design, quality printing and meaningful
            brand experiences.
          </p>

          {/* GLASS CARDS */}

          <div className="about-glass-grid">

            {STATS.map((stat, index) => (

              <div
                key={stat.label}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="about-glass-card"
              >

                <div
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                  className="about-glass-number"
                >
                  0+
                </div>

                <p className="about-glass-label">
                  {stat.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
