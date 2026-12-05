
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ASSETS = "/Video/Images";

const stages = [
  {
    image: "paper.png",
    label: "01 — THE BEGINNING",
    title: "It starts with an idea.",
    description: "A blank canvas. Endless possibilities.",
  },
  {
    image: "sketch.png",
    label: "02 — THE CONCEPT",
    title: "Imagination takes shape.",
    description: "Every detail begins with a thought.",
  },
  {
    image: "design.png",
    label: "03 — THE DESIGN",
    title: "Ideas come to life.",
    description: "Through colour, form and creativity.",
  },
  {
    image: "print.png",
    label: "04 — THE TRANSFORMATION",
    title: "From digital to tangible.",
    description: "Bringing creativity into the real world.",
  },
  {
    image: "branding.png",
    label: "05 — THE CREATION",
    title: "Beyond just design.",
    description: "Complete Designing Solutions.",
  },
];

export default function PaperJourney({ start = true }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const navRef = useRef(null);
  const objectRef = useRef(null);
  const imageRefs = useRef([]);
  const storyRefs = useRef([]);
  const scrollRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    if (!start) return;

    const section = sectionRef.current;
    const parent = section.parentElement;

    const ctx = gsap.context(() => {
      const images = imageRefs.current;
      const stories = storyRefs.current;
      const object = objectRef.current;

      // INITIAL SETTINGS

      gsap.set(section, { autoAlpha: 1 });

      gsap.set(images, {
        autoAlpha: 0,
        scale: 1,
      });

      gsap.set(images[0], {
        autoAlpha: 1,
      });

      gsap.set(stories, {
        autoAlpha: 0,
        y: 40,
      });

      gsap.set(object, {
        xPercent: -50,
        yPercent: -50,
        y: () => window.innerHeight * 0.42,
        rotation: -12,
        scale: 0.85,
        transformOrigin: "center center",
      });

      gsap.set(progressRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // INITIAL HEADING REVEAL

      const intro = gsap.timeline();

      intro.fromTo(
        headingRef.current,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      );

      intro.fromTo(
        navRef.current,
        { autoAlpha: 0, y: -10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
        },
        0
      );

      // SCROLL ANIMATION

      const tl = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power2.inOut",
        },
      });

      // Initial screen hold

      tl.to({}, { duration: 0.5 });

      // STAGE 01 — PAPER RISES

      tl.addLabel("paper");

      tl.to(
        headingRef.current,
        {
          autoAlpha: 0,
          y: -90,
          duration: 1.2,
        },
        "paper"
      );

      tl.to(
        object,
        {
          y: 0,
          x: () =>
            window.innerWidth < 768
              ? 0
              : window.innerWidth * 0.19,
          rotation: 8,
          scale: 1,
          duration: 2,
        },
        "paper"
      );

      tl.to(
        stories[0],
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
        },
        "paper+=1.2"
      );

      tl.to({}, { duration: 0.8 });

      // STAGES 02–05
      // IMAGE TRANSFORMATION ON SCROLL

      for (let i = 1; i < stages.length; i++) {
        const label = `stage-${i}`;
        const direction = i % 2 === 0 ? 1 : -1;

        tl.addLabel(label);

        // Previous text disappears

        tl.to(
          stories[i - 1],
          {
            autoAlpha: 0,
            y: -35,
            duration: 0.6,
          },
          label
        );

        // Object moves to opposite side

        tl.to(
          object,
          {
            x: () =>
              window.innerWidth < 768
                ? 0
                : window.innerWidth * 0.19 * direction,

            rotation: direction * 10,
            scale: i === 4 ? 1.12 : 1,
            duration: 2,
          },
          label
        );

        // Previous image fades out

        tl.to(
          images[i - 1],
          {
            autoAlpha: 0,
            scale: 0.94,
            duration: 1,
          },
          `${label}+=0.35`
        );

        // Next image reveals

        tl.fromTo(
          images[i],
          {
            autoAlpha: 0,
            scale: 1.06,
          },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 1.2,
            immediateRender: false,
          },
          `${label}+=0.35`
        );

        // New story reveals

        tl.to(
          stories[i],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
          },
          `${label}+=1.2`
        );

        // Hold each composition

        tl.to({}, { duration: 0.9 });
      }

      // FINAL COMPOSITION

      tl.addLabel("final");

      tl.to(
        stories[4],
        {
          autoAlpha: 0,
          y: -40,
          duration: 0.8,
        },
        "final"
      );

      tl.to(
        object,
        {
          x: 0,
          rotation: 0,
          scale: 1.2,
          duration: 1.5,
        },
        "final"
      );

      tl.to({}, { duration: 0.8 });

      // EXIT BEFORE ABOUT SECTION

      tl.to(object, {
        y: () => -window.innerHeight * 0.85,
        autoAlpha: 0,
        scale: 0.85,
        duration: 1.5,
      });

      tl.to(
        scrollRef.current,
        {
          autoAlpha: 0,
          duration: 0.5,
        },
        "<"
      );

      // SCROLL PROGRESS BAR

      const totalDuration = tl.duration();

      tl.to(
        progressRef.current,
        {
          scaleX: 1,
          duration: totalDuration,
          ease: "none",
        },
        0
      );

      // PIN COMPLETE HERO SECTION

      ScrollTrigger.create({
        trigger: parent,
        animation: tl,
        start: "top top",
        end: () => `+=${window.innerHeight * 6}`,
        pin: parent,
        pinSpacing: true,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 10,
      });

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, [start]);

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="absolute inset-0 w-full h-full
                 bg-[#FAFAFA] overflow-hidden invisible"
    >

      {/* TOP NAVIGATION */}

      <nav
        ref={navRef}
        className="absolute top-5 md:top-6
                   right-5 md:right-12 z-40
                   flex items-center gap-2 opacity-0"
      >
        <button
          onClick={() => navigateTo("about")}
          className="hidden sm:block rounded-full
                     bg-[#EEEEEE] px-6 py-3 text-xs"
        >
          About Us
        </button>

        <button
          onClick={() => navigateTo("services")}
          className="hidden md:block rounded-full
                     bg-[#EEEEEE] px-6 py-3 text-xs"
        >
          Our Services
        </button>

        <button
          onClick={() => navigateTo("contact")}
          className="rounded-full bg-[#E21B23]
                     text-white px-5 py-3 text-xs"
        >
          Contact Us ↗
        </button>
      </nav>

      {/* INITIAL HOME PAGE HEADING */}

      <div
        ref={headingRef}
        className="absolute top-[16%] md:top-[14%]
                   left-0 w-full text-center
                   px-5 z-20 opacity-0"
      >
        <h1
          className="text-[clamp(40px,5.5vw,90px)]
                     leading-[1.06] tracking-[-0.045em]
                     font-normal text-[#171717]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Every great brand
          <br />
          begins with a
          <br />
          <span className="text-[#E21B23]">
            blank canvas.
          </span>
        </h1>

        <p
          className="mt-6 text-xs md:text-base
                     text-neutral-500"
        >
          Transforming ideas into identities since 1994.
        </p>
      </div>

      {/* MAIN ANIMATED OBJECT */}

      <div
        ref={objectRef}
        className="absolute left-1/2 top-1/2
                   w-[85vw] md:w-[43vw]
                   max-w-[680px] aspect-square
                   z-10 pointer-events-none"
        style={{
          willChange: "transform",
        }}
      >
        {stages.map((stage, index) => (
          <img
            key={stage.image}
            ref={(el) => {
              imageRefs.current[index] = el;
            }}
            src={`${ASSETS}/${stage.image}`}
            alt={stage.label}
            draggable={false}
            loading="eager"
            className="absolute inset-0
                       w-full h-full object-contain
                       select-none opacity-0"
          />
        ))}
      </div>

      {/* SCROLL STORY CONTENT */}

      {stages.map((stage, index) => (
        <div
          key={stage.label}
          ref={(el) => {
            storyRefs.current[index] = el;
          }}
          className={`absolute
                      top-[15%] md:top-[36%]
                      left-[7%] right-[7%]
                      md:w-[34%]
                      z-20 opacity-0
                      pointer-events-none
                      ${
                        index % 2 === 0
                          ? "md:left-[8%] md:right-auto"
                          : "md:right-[8%] md:left-auto"
                      }`}
        >
          <span
            className="text-[10px] md:text-xs
                       tracking-[0.2em]
                       text-[#E21B23]"
          >
            {stage.label}
          </span>

          <h2
            className="mt-4
                       text-[clamp(34px,4.8vw,75px)]
                       leading-[1.05]
                       tracking-[-0.04em]
                       text-[#171717]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {stage.title}
          </h2>

          <p
            className="mt-5 text-sm md:text-base
                       text-neutral-500 max-w-[300px]"
          >
            {stage.description}
          </p>
        </div>
      ))}

      {/* SCROLL INDICATOR */}

      <div
        ref={scrollRef}
        className="absolute bottom-8
                   left-1/2 -translate-x-1/2
                   flex flex-col items-center gap-3
                   z-30"
      >
        <span
          className="text-[9px] uppercase
                     tracking-[0.3em] text-neutral-400"
        >
          Scroll to explore
        </span>

        <svg
          width="16"
          height="25"
          viewBox="0 0 16 25"
          fill="none"
        >
          <path
            d="M8 1V23M2 17L8 23L14 17"
            stroke="#E21B23"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* SCROLL PROGRESS */}

      <div
        className="absolute bottom-0 left-0
                   w-full h-[2px] bg-neutral-200 z-40"
      >
        <div
          ref={progressRef}
          className="w-full h-full bg-[#E21B23]"
        />
      </div>

    </section>
  );
}
