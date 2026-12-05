import React, { useRef, useLayoutEffect, useId } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RED = "#E21B23";

function ExtrudedRedGlassNumber({ value }) {
  // Multi-layer 3D extrusion depth along Z/diagonal axis (like real 3D glass in reference)
  const depthLayers = Array.from({ length: 14 }, (_, i) => i + 1);

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ perspective: "900px" }}
    >
      {/* Ambient red backlight glow behind 3D glass */}
      <div
        className="pointer-events-none absolute w-36 h-24 md:w-44 md:h-28 rounded-full blur-2xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(226,27,35,0.75) 0%, rgba(255,140,145,0.25) 55%, transparent 75%)",
        }}
      />

      {/* Ground contact shadow */}
      <div
        className="pointer-events-none absolute -bottom-2 w-28 md:w-36 h-4 rounded-full blur-md opacity-40"
        style={{
          background: "rgba(90, 8, 12, 0.55)",
        }}
      />

      <div
        className="relative inline-grid place-items-center"
        style={{
          transform: "rotateX(10deg) rotateY(-12deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* 3D Extruded Side Walls (Crimson-tinted glass thickness) */}
        {depthLayers.map((layer) => (
          <span
            key={layer}
            aria-hidden="true"
            className="col-start-1 row-start-1 text-[clamp(48px,5.6vw,76px)] font-extrabold tracking-[-0.055em] leading-none pointer-events-none"
            style={{
              transform: `translate3d(${layer * 1.15}px, ${layer * 1.25}px, ${-layer * 2}px)`,
              color:
                layer > 10
                  ? "rgba(110, 10, 15, 0.65)"
                  : "rgba(185, 22, 29, 0.42)",
            }}
          >
            {value}
          </span>
        ))}

        {/* Front Frosted Red Glass Face */}
        <span
          className="relative col-start-1 row-start-1 text-[clamp(48px,5.6vw,76px)] font-extrabold tracking-[-0.055em] leading-none"
          style={{
            transform: "translate3d(0px, 0px, 4px)",
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(255,215,217,0.68) 38%, rgba(226,27,35,0.58) 75%, rgba(165,14,20,0.78) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.9)",
            filter: "drop-shadow(0 6px 10px rgba(180, 20, 28, 0.25))",
          }}
        >
          {value}
        </span>

        {/* Crisp Top Specular Glass Highlight Edge */}
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 text-[clamp(48px,5.6vw,76px)] font-extrabold tracking-[-0.055em] leading-none pointer-events-none"
          style={{
            transform: "translate3d(-1px, -1px, 6px)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, transparent 45%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: 0.75,
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);

  const yearsRef = useRef(null);
  const projectsRef = useRef(null);
  const clientsRef = useRef(null);
  const introRef = useRef(null);

  const zeroRef = useRef(null);
  const sandRef = useRef(null);
  const upperSandRef = useRef(null);
  const particlesRef = useRef([]);

  const dotRef = useRef(null);
  const projectCountRef = useRef(null);
  const clientCountRef = useRef(null);
  const progressRef = useRef(null);

  const clipId = useId();

  const particles = Array.from({ length: 75 }, (_, i) => ({
    x: 26 + ((i * 17) % 68),
    y: 26 + ((i * 23) % 64),
    r: 0.8 + (i % 4) * 0.4,
  }));

  const statsData = [
    { num: "30+", title: "Years of Design" },
    { num: "10K+", title: "Projects Completed" },
    { num: "500+", title: "Clients Served" },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const years = yearsRef.current;
      const projects = projectsRef.current;
      const clients = clientsRef.current;
      const intro = introRef.current;
      const dot = dotRef.current;

      const projectCounter = { value: 0 };
      const clientCounter = { value: 0 };

      gsap.set([projects, clients, intro], { autoAlpha: 0 });
      gsap.set(years, { autoAlpha: 1, scale: 1 });

      gsap.set(sandRef.current, {
        scaleY: 0,
        transformOrigin: "center bottom",
      });

      gsap.set(upperSandRef.current, {
        scaleY: 1,
        transformOrigin: "center bottom",
      });

      gsap.set(particlesRef.current, { opacity: 0, y: 0 });

      gsap.set(dot, {
        autoAlpha: 0,
        scale: 0.5,
        xPercent: -50,
        yPercent: -50,
      });

      gsap.set(progressRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 4}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(progressRef.current, { scaleX: self.progress });
          },
        },
      });

      // 01 — 30+ YEARS OF DESIGN
      tl.fromTo(
        years.querySelectorAll(".line-inner"),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      tl.to(zeroRef.current, {
        rotation: 180,
        transformOrigin: "center center",
        duration: 0.75,
        ease: "power3.inOut",
      });

      tl.to(
        particlesRef.current,
        {
          opacity: 1,
          y: 78,
          duration: 1.2,
          stagger: { amount: 0.55, from: "random" },
          ease: "power1.in",
        },
        "sand"
      );

      tl.to(
        upperSandRef.current,
        { scaleY: 0, duration: 1.6, ease: "none" },
        "sand"
      );

      tl.to(
        sandRef.current,
        { scaleY: 1, duration: 1.6, ease: "none" },
        "sand"
      );

      tl.to(particlesRef.current, { opacity: 0, duration: 0.2 });
      tl.to({}, { duration: 0.35 });

      tl.to(years, {
        scale: 3,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.inOut",
      });

      // 02 — 10,000+ PROJECTS
      tl.set(projects, { autoAlpha: 1 });

      tl.to(
        dot,
        {
          autoAlpha: 1,
          scale: 1,
          top: "36%",
          left: "54%",
          duration: 0.5,
          ease: "power3.out",
        },
        "-=0.2"
      );

      tl.fromTo(
        projects.querySelectorAll(".line-inner"),
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      tl.to(
        projectCounter,
        {
          value: 10000,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            if (projectCountRef.current) {
              projectCountRef.current.textContent = Math.round(
                projectCounter.value
              ).toLocaleString("en-US");
            }
          },
        },
        "projectsCount"
      );

      tl.to(
        dot,
        {
          top: "55.5%",
          left: "50%",
          scale: 0.75,
          duration: 0.7,
          ease: "power2.inOut",
        },
        "projectsCount+=0.3"
      );

      tl.fromTo(
        projects.querySelector(".red-line"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.inOut" },
        "projectsCount+=0.45"
      );

      tl.to({}, { duration: 0.5 });

      tl.to(projects.querySelectorAll(".line-inner"), {
        yPercent: -115,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.in",
      });

      tl.to(
        projects.querySelector(".red-line"),
        { scaleX: 0, duration: 0.35, ease: "power2.in" },
        "<"
      );

      tl.set(projects, { autoAlpha: 0 });

      // 03 — 500+ CLIENTS
      tl.set(clients, { autoAlpha: 1 });

      tl.to(dot, {
        top: "34%",
        left: "47%",
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
      });

      tl.fromTo(
        clients.querySelectorAll(".line-inner"),
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      tl.to(
        clientCounter,
        {
          value: 500,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            if (clientCountRef.current) {
              clientCountRef.current.textContent = Math.round(
                clientCounter.value
              );
            }
          },
        },
        "clientsCount"
      );

      tl.to(
        dot,
        {
          top: "56.5%",
          left: "46.8%",
          scale: 0.72,
          duration: 0.6,
          ease: "power3.inOut",
        },
        "clientsCount+=0.3"
      );

      tl.to({}, { duration: 0.5 });

      tl.to(clients.querySelectorAll(".line-inner"), {
        yPercent: -115,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.in",
      });

      tl.set(clients, { autoAlpha: 0 });

      // 04 — FINAL EDITORIAL + 3D RED GLASS CARDS (No extra card paragraph)
      tl.set(intro, { autoAlpha: 1 });

      tl.to(dot, {
        top: "20%",
        left: "28%",
        scale: 0.8,
        duration: 0.55,
        ease: "power3.inOut",
      });

      tl.to(dot, { autoAlpha: 0, duration: 0.3 });

      tl.fromTo(
        intro.querySelectorAll(".line-inner"),
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.35"
      );

      tl.fromTo(
        intro.querySelectorAll(".glass-card"),
        { y: 36, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
        },
        "-=0.3"
      );

      tl.to({}, { duration: 0.8 });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100svh] overflow-hidden bg-[#EAEAEA] text-[#111111]"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {/* FLOATING SIGNATURE RED DOT */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-30 flex items-center justify-center"
      >
        <span className="absolute w-14 h-14 md:w-20 md:h-20 rounded-full border border-[#E21B23]/20" />
        <span className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#E21B23]" />
      </div>

      {/* 01 — 30+ YEARS OF DESIGN */}
      <div
        ref={yearsRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
      >
        <div className="overflow-hidden py-1">
          <div className="line-inner flex items-center justify-center leading-none">
            <span className="text-[clamp(80px,16vw,185px)] font-semibold tracking-[-0.075em]">
              3
            </span>

            <div
              ref={zeroRef}
              className="relative w-[clamp(56px,11.5vw,130px)] aspect-[120/180]"
            >
              <svg viewBox="0 0 120 180" className="w-full h-full">
                <defs>
                  <clipPath id={clipId}>
                    <ellipse cx="60" cy="90" rx="40" ry="67" />
                  </clipPath>
                </defs>

                <ellipse cx="60" cy="90" rx="49" ry="79" fill="#EAEAEA" />

                <g clipPath={`url(#${clipId})`}>
                  <g ref={upperSandRef}>
                    <path d="M10 15 H110 V65 Q60 95 10 65 Z" fill={RED} />
                  </g>

                  {particles.map((particle, i) => (
                    <circle
                      key={i}
                      ref={(el) => {
                        particlesRef.current[i] = el;
                      }}
                      cx={particle.x}
                      cy={particle.y}
                      r={particle.r}
                      fill={RED}
                    />
                  ))}

                  <g ref={sandRef}>
                    <path
                      d="M10 125 Q60 110 110 125 V180 H10 Z"
                      fill={RED}
                    />
                  </g>
                </g>

                <ellipse
                  cx="60"
                  cy="90"
                  rx="49"
                  ry="79"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="16"
                />
              </svg>
            </div>

            <span className="self-start text-[#E21B23] text-[clamp(28px,5vw,60px)] font-medium mt-2 ml-1">
              +
            </span>
          </div>
        </div>

        <div className="overflow-hidden mt-3">
          <h2 className="line-inner text-[clamp(18px,2.4vw,30px)] font-medium tracking-[-0.02em]">
            Years of Design
          </h2>
        </div>

        <div className="overflow-hidden mt-2">
          <p className="line-inner text-[11px] md:text-xs tracking-[0.22em] uppercase text-black/45">
            Since 1994
          </p>
        </div>
      </div>

      {/* 02 — 10,000+ PROJECTS */}
      <div
        ref={projectsRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 invisible"
      >
        <div className="overflow-hidden">
          <div className="line-inner flex items-start justify-center leading-none">
            <span
              ref={projectCountRef}
              className="text-[clamp(68px,14vw,165px)] font-semibold tracking-[-0.07em] tabular-nums"
            >
              0
            </span>
            <span className="text-[#E21B23] text-[clamp(28px,4.8vw,56px)] font-medium ml-1.5 mt-1">
              +
            </span>
          </div>
        </div>

        <div className="red-line w-[45%] max-w-[320px] h-[2.5px] bg-[#E21B23] mt-4 origin-center" />

        <div className="overflow-hidden mt-5">
          <h2 className="line-inner text-[clamp(19px,2.5vw,32px)] font-medium tracking-[-0.02em]">
            Projects Completed
          </h2>
        </div>
      </div>

      {/* 03 — 500+ CLIENTS */}
      <div
        ref={clientsRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 invisible"
      >
        <div className="overflow-hidden">
          <div className="line-inner flex items-start justify-center leading-none">
            <span
              ref={clientCountRef}
              className="text-[clamp(74px,15vw,175px)] font-semibold tracking-[-0.07em] tabular-nums"
            >
              0
            </span>
            <span className="text-[#E21B23] text-[clamp(28px,4.8vw,56px)] font-medium ml-2 mt-1">
              +
            </span>
          </div>
        </div>

        <div className="overflow-hidden mt-5">
          <h2 className="line-inner text-[clamp(19px,2.5vw,32px)] font-medium tracking-[-0.02em]">
            Clients Served
          </h2>
        </div>
      </div>

      {/* 04 — FINAL EDITORIAL + 3D RED GLASS CARDS */}
      <div
        ref={introRef}
        className="absolute inset-0 flex flex-col justify-center px-6 md:px-[10%] invisible"
      >
        <div className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end mb-7 md:mb-9">
            <div className="md:col-span-5">
              <div className="overflow-hidden">
                <h2 className="line-inner text-[clamp(24px,3.2vw,42px)] font-semibold uppercase leading-[1.08] tracking-[-0.03em] text-[#1A1A1A]">
                  We are{" "}
                  <span
                    className="text-[#E21B23] normal-case font-normal"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    Profiles.
                  </span>
                </h2>
              </div>
              <div className="overflow-hidden mt-1.5">
                <p className="line-inner text-xs uppercase tracking-[0.22em] text-black/45">
                  Advertising · Design · Print
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="overflow-hidden">
                <p className="line-inner text-xs md:text-sm text-black/60 leading-relaxed max-w-lg">
                  Established in 1994, Profiles is an independent advertising
                  and design studio delivering distinctive brand identities,
                  creative communication and thoughtfully crafted print
                  solutions.
                </p>
              </div>
            </div>
          </div>

          {/* 3 GLASS CARDS WITH 3D EXTRUDED RED GLASS NUMBERS & TITLE ONLY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {statsData.map((item, idx) => (
              <div
                key={idx}
                className="glass-card group relative overflow-hidden rounded-2xl p-6 md:p-7
                           bg-gradient-to-b from-white/75 to-white/40
                           backdrop-blur-xl border border-white/85
                           shadow-[0_18px_40px_-15px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.95)]
                           transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="h-32 md:h-40 flex items-center justify-center">
                  <ExtrudedRedGlassNumber value={item.num} />
                </div>

                <div className="mt-3 pt-3 border-t border-black/[0.06] text-center">
                  <h3 className="text-sm md:text-[15px] font-semibold text-[#1A1A1A] tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SCROLL PROGRESS */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-black/5 z-30">
        <div ref={progressRef} className="w-full h-full bg-[#E21B23]" />
      </div>
    </section>
  );
}