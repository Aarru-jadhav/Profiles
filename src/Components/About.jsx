import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: 30,
    suffix: "+",
    label: "Years of Experience",
    color: "#E21B23",
    width: 85,
  },
  {
    value: 10000,
    suffix: "+",
    label: "Projects Delivered",
    color: "#222222",
    width: 95,
  },
  {
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    color: "#999999",
    width: 75,
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const numberRefs = useRef([]);
  const barRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // HEADING ANIMATION

      gsap.fromTo(
        headingRef.current,
        {
          y: 45,
        },
        {
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );

      // NUMBERS AND GRADIENT BARS

      STATS.forEach((stat, index) => {

        const counter = { value: 0 };

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: numberRefs.current[index],
            start: "top 90%",
            end: "top 35%",
            scrub: 1.5,
          },
        });

        timeline.to(
          counter,
          {
            value: stat.value,
            duration: 1,
            ease: "none",

            onUpdate: () => {
              numberRefs.current[index].textContent =
                Math.round(counter.value)
                  .toLocaleString("en-IN") +
                stat.suffix;
            },
          },
          0
        );

        timeline.fromTo(
          barRefs.current[index],
          {
            width: "0%",
          },
          {
            width: `${stat.width}%`,
            duration: 1,
            ease: "none",
          },
          0
        );

      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="
        relative
        z-30
        w-full
        min-h-[100svh]
        bg-[#FAFAFA]
        text-[#151515]
        rounded-t-[30px]
        px-6
        md:px-12
        py-10
        md:py-16
        overflow-hidden
      "
    >

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:wght@400;500&display=swap');

        .about-section {
          font-family: "Manrope", sans-serif;
        }

        .about-heading {
          font-family: "Playfair Display", serif;
        }

        .about-number {
          font-variant-numeric: tabular-nums;
          letter-spacing: -0.065em;
        }
      `}</style>

      <div className="about-section">

        {/* TOP LABEL */}

        <div
          className="
            flex
            items-center
            justify-between
            text-[11px]
            font-medium
          "
        >
          <span>About Us</span>
          <span>Chapter 02</span>
        </div>

        {/* MAIN HEADING */}

        <div
          ref={headingRef}
          className="
            pt-12
            md:pt-16
            pb-10
            md:pb-14
          "
        >

          <h2
            className="
              about-heading
              text-[clamp(38px,6vw,96px)]
              leading-[1]
              tracking-[-0.055em]
              uppercase
            "
          >
            Experience that
            <br />
            speaks.
          </h2>

          <p
            className="
              mt-6
              max-w-[560px]
              text-[13px]
              md:text-[15px]
              leading-relaxed
              text-black/55
            "
          >
            Since 1994, Profiles has been bringing
            creative ideas to life through thoughtful
            design, quality printing and meaningful
            brand experiences.
          </p>

        </div>

        {/* STATISTICS */}

        <div className="w-full">

          {STATS.map((stat, index) => (

            <div
              key={stat.label}
              className="
                grid
                grid-cols-[36%_1fr]
                md:grid-cols-[27%_1fr]
                items-center
                gap-5
                md:gap-12
                border-t
                border-black/10
                py-7
                md:py-10
              "
            >

              {/* LEFT SIDE NUMBERS */}

              <div>

                <div
                  className="
                    flex
                    items-center
                    gap-4
                    md:gap-8
                  "
                >

                  <span
                    ref={(el) => {
                      numberRefs.current[index] = el;
                    }}
                    className="
                      about-number
                      text-[clamp(32px,5vw,78px)]
                      font-medium
                      leading-none
                    "
                  >
                    0+
                  </span>

                  <span
                    className="
                      hidden
                      md:flex
                      items-center
                      justify-center
                      w-7
                      h-7
                      rounded-full
                      bg-black/[0.05]
                    "
                  >
                    <span
                      className="
                        w-1.5
                        h-1.5
                        rounded-full
                        bg-[#E21B23]
                      "
                    />
                  </span>

                </div>

                <p
                  className="
                    mt-3
                    text-[10px]
                    md:text-[13px]
                    text-black/50
                  "
                >
                  {stat.label}
                </p>

              </div>

              {/* RIGHT SIDE ANIMATED BAR */}

              <div
                className="
                  relative
                  w-full
                  h-[48px]
                  md:h-[82px]
                  flex
                  items-center
                "
              >

                <div
                  ref={(el) => {
                    barRefs.current[index] = el;
                  }}
                  className="
                    relative
                    h-full
                    min-w-[48px]
                    md:min-w-[82px]
                    rounded-full
                  "
                  style={{
                    background: `linear-gradient(
                      90deg,
                      ${stat.color}45 0%,
                      ${stat.color}15 60%,
                      transparent 100%
                    )`,
                  }}
                >

                  {/* MOVING WHITE CIRCLE */}

                  <div
                    className="
                      absolute
                      right-1
                      top-1
                      bottom-1
                      aspect-square
                      rounded-full
                      bg-white
                      shadow-[0_0_12px_rgba(0,0,0,0.06)]
                    "
                  />

                </div>

              </div>

            </div>

          ))}

          <div className="border-t border-black/10" />

        </div>

        {/* BOTTOM LABEL */}

        <div
          className="
            flex
            items-center
            justify-between
            mt-10
            text-[11px]
            text-black/40
          "
        >
          <span>Established in 1994</span>

          <span className="text-[#E21B23]">
            Profiles.
          </span>
        </div>

      </div>

    </section>
  );
}