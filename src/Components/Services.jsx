
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Design",
    description:
      "We transform ideas into impactful visual experiences through thoughtful design and creative communication.",
  },
  {
    title: "Print",
    description:
      "We bring creative designs to life with precision, quality materials and professional printing solutions.",
  },
  {
    title: "Installation",
    description:
      "We take your brand beyond design and print, delivering seamless on-site execution and installation.",
  },
];

// CONTINUOUS CYLINDRICAL TEXT

const TEXT = "Services @ Profiles   ";

const CYLINDER_TEXT = TEXT.repeat(3);

export default function Services() {

  const sectionRef = useRef(null);
  const revealRef = useRef(null);
  const backgroundRef = useRef(null);
  const cardsRef = useRef(null);
  const cylinderRef = useRef(null);

  // ==========================================
  // INDIVIDUAL LETTER POSITIONING
  // ==========================================

  useLayoutEffect(() => {

    const section = sectionRef.current;
    const cylinder = cylinderRef.current;

    let active = true;

    const layoutCylinder = () => {

      if (!active || !cylinder) return;

      const letters = Array.from(cylinder.children);

      // Measure actual character widths

      const widths = letters.map(
        (letter) => letter.offsetWidth
      );

      const spacing = section.clientWidth < 768
        ? 1
        : 2;

      const circumference = widths.reduce(
        (total, width) => total + width + spacing,
        0
      );

      const radius = circumference / (2 * Math.PI);

      cylinder.style.setProperty(
        "--radius",
        `${radius}px`
      );

      cylinder.style.setProperty(
        "--cylinder-depth",
        `${-radius}px`
      );

      let distance = 0;

      letters.forEach((letter, index) => {

        const width = widths[index];

        const angle =
          ((distance + width / 2) / circumference) *
          360;

        letter.style.setProperty(
          "--angle",
          `${angle}deg`
        );

        distance += width + spacing;

      });

    };

    layoutCylinder();

    document.fonts?.ready.then(() => {

      if (active) layoutCylinder();

    });

    const observer = new ResizeObserver(
      layoutCylinder
    );

    observer.observe(section);

    return () => {

      active = false;

      observer.disconnect();

    };

  }, []);

  // ==========================================
  // ORIGINAL GSAP SCROLL ANIMATION
  // ==========================================

  useLayoutEffect(() => {

    const ctx = gsap.context(() => {

      const section = sectionRef.current;
      const reveal = revealRef.current;
      const background = backgroundRef.current;
      const cards = cardsRef.current;

      const getRadius = () =>
        Math.hypot(
          section.clientWidth / 2,
          section.clientHeight / 2
        ) + 10;

      const getTravel = () =>
        cards.scrollHeight +
        section.clientHeight * 0.15;

      // INITIAL STATE

      gsap.set(reveal, {
        clipPath: "circle(0px at 50% 50%)",
      });

      gsap.set(background, {
        scale: 1.15,
      });

      gsap.set(cards, {
        y: () => section.clientHeight + 100,
      });

      // ORIGINAL SCROLL TIMELINE

      const tl = gsap.timeline({

        defaults: {
          ease: "none",
        },

        scrollTrigger: {

          trigger: section,

          start: "top top",

          end: () =>
            `+=${section.clientHeight * 6.5}`,

          pin: true,

          pinSpacing: true,

          scrub: 1.2,

          anticipatePin: 1,

          invalidateOnRefresh: true,

        },

      });

      // CIRCLE EXPANSION

      tl.to(
        reveal,
        {
          clipPath: () =>
            `circle(${getRadius()}px at 50% 50%)`,

          duration: 2.5,
        },
        0
      );

      // BACKGROUND ZOOM

      tl.to(
        background,
        {
          scale: 1,
          duration: 2.5,
        },
        0
      );

      // SERVICE CARDS SCROLL

      tl.to(
        cards,
        {
          y: () => -getTravel(),
          duration: 5.5,
        },
        2.5
      );

      // FOOTER OVERLAP HOLD

      tl.to(
        {},
        {
          duration: 8 / 5.5,
        },
        8
      );

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (

    <section
      id="services"
      ref={sectionRef}
      className="
        relative
        z-40
        w-full
        h-[100svh]
        bg-white
        overflow-hidden
      "
    >

      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        .profiles-services {

          font-family: "Manrope", sans-serif;

        }

        .services-reveal {

          will-change: clip-path;

        }

        .services-cards {

          will-change: transform;

        }

        .services-background {

          will-change: transform;

        }

        /* =====================================
           CYLINDER PERSPECTIVE
        ===================================== */

        .services-cylinder-scene {

          position: absolute;

          inset: 0;

          width: 100%;

          height: 100%;

          perspective: 110vw;

          perspective-origin: 50% 50%;

          pointer-events: none;

        }

        /* =====================================
           CONTINUOUS CYLINDER ROTATION
        ===================================== */

        .services-cylinder {

          position: absolute;

          left: 50%;

          top: 50%;

          width: 0;

          height: 0;

          --radius: 500px;

          --cylinder-depth: -500px;

          transform-style: preserve-3d;

          transform-origin: center;

          will-change: transform;

          animation:
            servicesCylinderSpin
            24s
            linear
            infinite;

        }

        @keyframes servicesCylinderSpin {

          from {

            transform:
              translateZ(var(--cylinder-depth))
              rotateY(0deg);

          }

          to {

            transform:
              translateZ(var(--cylinder-depth))
              rotateY(-360deg);

          }

        }

        /* =====================================
           INDIVIDUAL CYLINDRICAL LETTERS
        ===================================== */

        .services-cylinder-letter {

          position: absolute;

          left: 0;

          top: 0;

          display: block;

          width: max-content;

          white-space: pre;

          font-family: "Manrope", sans-serif;

          font-size: clamp(75px, 11vw, 180px);

          font-weight: 600;

          line-height: 1;

          color: #FFFFFF;

          user-select: none;

          pointer-events: none;

          backface-visibility: hidden;

          -webkit-backface-visibility: hidden;

          transform:

            translate(-50%, -50%)

            rotateY(var(--angle, 0deg))

            translateZ(var(--radius));

        }

        /* =====================================
           SOFT EDGE SHADING
        ===================================== */

        .services-cylinder-shading {

          position: absolute;

          inset: 0;

          pointer-events: none;

          background: linear-gradient(

            90deg,

            rgba(0, 0, 0, 0.40) 0%,

            rgba(0, 0, 0, 0.10) 20%,

            transparent 35%,

            transparent 65%,

            rgba(0, 0, 0, 0.10) 80%,

            rgba(0, 0, 0, 0.40) 100%

          );

        }

        /* =====================================
           ORIGINAL SERVICE CARD STYLES
        ===================================== */

        .service-card-title {

          font-family: "Panchang", sans-serif;

          font-weight: 400;

          font-size: clamp(22px, 2.5vw, 38px);

          line-height: 1.2;

          letter-spacing: -0.02em;

        }

        .service-card-title-long {

          font-size: clamp(18px, 1.85vw, 29px);

        }

        .service-card-description {

          font-family: "Outfit", sans-serif;

          font-weight: 400;

        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 767px) {

          .services-cylinder-scene {

            perspective: 160vw;

          }

          .services-cylinder-letter {

            font-size: clamp(48px, 13vw, 90px);

          }

          .service-card-title {

            font-size: 28px;

          }

          .service-card-title-long {

            font-size: clamp(18px, 5.5vw, 26px);

          }

        }

        @media (prefers-reduced-motion: reduce) {

          .services-cylinder {

            animation: none;

            transform:
              translateZ(var(--cylinder-depth))
              rotateY(0deg);

          }

        }

      `}</style>

      {/* CIRCULAR REVEAL CONTAINER */}

      <div
        ref={revealRef}
        className="
          profiles-services
          services-reveal
          absolute inset-0
          w-full h-full
          bg-[#050505]
          overflow-hidden
        "
        style={{
          clipPath: "circle(0px at 50% 50%)",
        }}
      >

        {/* BACKGROUND IMAGE */}

        <div
          ref={backgroundRef}
          className="
            services-background
            absolute inset-0
            w-full h-full
          "
          style={{
            backgroundImage:
              "url('/Video/Images/services-bg.jpg')",

            backgroundSize: "cover",

            backgroundPosition: "center",

            backgroundRepeat: "no-repeat",
          }}
        />

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-black/40" />

        {/* =====================================
            CONTINUOUS CYLINDRICAL TYPOGRAPHY
        ===================================== */}

        <div
          className="services-cylinder-scene"
          aria-hidden="true"
        >

          <div
            ref={cylinderRef}
            className="services-cylinder"
          >

            {Array.from(CYLINDER_TEXT).map(
              (letter, index) => (

                <span
                  key={index}
                  className="services-cylinder-letter"
                >

                  {letter === " "
                    ? "\u00A0"
                    : letter}

                </span>

              )
            )}

          </div>

        </div>

        {/* CYLINDER EDGE SHADING */}

        <div className="services-cylinder-shading" />

        {/* =====================================
            ORIGINAL SERVICE CARDS
        ===================================== */}

        <div
          ref={cardsRef}
          className="
            services-cards
            absolute
            top-0
            left-0
            w-full
            z-20
            flex
            flex-col
            gap-[10vh]
            md:gap-[5vh]
            px-4
            md:px-8
          "
        >

          {SERVICES.map((service, index) => (

            <div
              key={service.title}
              className={`
                flex
                w-full
                ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }
              `}
            >

              <article
                className="
                  relative
                  w-[88%]
                  sm:w-[65%]
                  md:w-[32%]
                  max-w-[460px]
                  min-h-[290px]
                  md:min-h-[340px]
                  bg-white
                  text-[#111111]
                  rounded-[30px]
                  md:rounded-[36px]
                  p-7
                  md:p-9
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                "
              >

                <div
                  className="
                    flex
                    flex-col
                    items-center
                    justify-center
                    w-full
                  "
                >

                  <h2
                    className={`
                      service-card-title
                      ${
                        service.title === "Installation"
                          ? "service-card-title-long"
                          : ""
                      }
                    `}
                  >

                    {service.title}

                  </h2>

                  <p
                    className="
                      service-card-description
                      mt-6
                      md:mt-7
                      text-[16px]
                      md:text-[18px]
                      leading-[1.6]
                      text-black/65
                      max-w-[340px]
                      mx-auto
                    "
                  >

                    {service.description}

                  </p>

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}
