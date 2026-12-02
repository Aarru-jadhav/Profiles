import React, {
  useRef,
  useLayoutEffect,
  useState,
} from "react";

import gsap from "gsap";
import PortfolioWheel from "./PortfolioWheel";

export default function CreativeBox() {
  const containerRef = useRef(null);
  const introRef = useRef(null);
  const pRef = useRef(null);
  const dotRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);

  const [showPortfolio, setShowPortfolio] =
    useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const intro = introRef.current;
      const p = pRef.current;
      const dot = dotRef.current;
      const logo = logoRef.current;
      const text = textRef.current;

      const screen =
        container.getBoundingClientRect();

      const centerX = screen.width / 2;
      const centerY = screen.height / 2;

      const dotSize = intro.offsetWidth * 0.15;

      const radius = Math.min(
        screen.width * 0.20,
        screen.height * 0.20,
        120
      );

      // ==========================================
      // INITIAL SETTINGS
      // ==========================================

      gsap.set(dot, {
        width: dotSize,
        height: dotSize,
        x: centerX,
        y: centerY,
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
        transformOrigin: "center center",
      });

      gsap.set(p, {
        opacity: 0,
        scale: 0.96,
        transformOrigin: "center center",
      });

      gsap.set(logo, {
        opacity: 0,
      });

      gsap.set(text, {
        opacity: 0,
        clipPath: "inset(-10% 100% -10% 0)",
      });

      const tl = gsap.timeline();

      // ==========================================
      // 01 — BLACK DOT APPEARS
      // ==========================================

      tl.to(dot, {
        opacity: 1,
        scale: 1,
        duration: 0.65,
        ease: "power3.out",
      });

      // ==========================================
      // 02 — DOT MOVES UPWARD
      // ==========================================

      tl.to(dot, {
        y: centerY - radius,
        duration: 0.65,
        ease: "power2.inOut",
      });

      // ==========================================
      // 03 — ORIGINAL CIRCULAR ANIMATION
      // ==========================================

      const orbit = {
        angle: -Math.PI / 2,
      };

      tl.to(orbit, {
        angle: Math.PI * 1.5,
        duration: 1.5,
        ease: "sine.inOut",

        onUpdate: () => {
          gsap.set(dot, {
            x:
              centerX +
              Math.cos(orbit.angle) * radius,

            y:
              centerY +
              Math.sin(orbit.angle) * radius,
          });
        },
      });

      // ==========================================
      // 04 — DOT RETURNS TO CENTER
      // ==========================================

      tl.to(dot, {
        x: centerX,
        y: centerY,
        duration: 0.85,
        ease: "power3.inOut",
      });

      // ==========================================
      // 05 — BLACK DOT COMPLETELY DISAPPEARS
      // ==========================================

      tl.set(dot, {
        opacity: 0,
        scale: 0,
      });

      // ==========================================
      // 06 — NORMAL RED P REVEAL
      // ==========================================

      tl.to(p, {
        opacity: 1,
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
      });

      // Hold P at center

      tl.to({}, {
        duration: 0.5,
      });

      // ==========================================
      // 07 — P MOVES TO TOP LEFT
      // ==========================================

      tl.to(intro, {
        x: () => {
          const start =
            intro.getBoundingClientRect();

          const end =
            logo.getBoundingClientRect();

          return (
            end.left +
            end.width / 2 -
            (start.left + start.width / 2)
          );
        },

        y: () => {
          const start =
            intro.getBoundingClientRect();

          const end =
            logo.getBoundingClientRect();

          return (
            end.top +
            end.height / 2 -
            (start.top + start.height / 2)
          );
        },

        scale: () => {
          const centerFont = parseFloat(
            getComputedStyle(p).fontSize
          );

          const finalFont = parseFloat(
            getComputedStyle(logo).fontSize
          );

          return finalFont / centerFont;
        },

        transformOrigin: "center center",
        duration: 1.5,
        ease: "power4.inOut",
      });

      // Switch to permanent P

      tl.set(logo, {
        opacity: 1,
      });

      tl.set(intro, {
        opacity: 0,
      });

      // ==========================================
      // 08 — REVEAL ROFILES
      // ==========================================

      tl.to(text, {
        opacity: 1,
        clipPath: "inset(-10% 0% -10% 0)",
        duration: 0.85,
        ease: "power3.out",
      });

      tl.set(text, {
        clipPath: "none",
      });

      // ==========================================
      // 09 — START PORTFOLIO CAROUSEL
      // ==========================================

      tl.call(() => {
        setShowPortfolio(true);
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen
                 bg-white overflow-hidden"
    >

      {/* ========================================
          PORTFOLIO WHEEL
      ======================================== */}

      <PortfolioWheel start={showPortfolio} />

      {/* ========================================
          INDEPENDENT BLACK DOT
      ======================================== */}

      <div
        ref={dotRef}
        className="absolute top-0 left-0
                   rounded-full bg-[#111111]
                   opacity-0 z-[100]
                   pointer-events-none"
        style={{
          willChange: "transform",
        }}
      />

      {/* ========================================
          CENTER P
      ======================================== */}

      <div
        className="absolute inset-0
                   flex items-center justify-center
                   pointer-events-none z-50"
      >
        <div
          ref={introRef}
          className="relative
                     w-[85px] md:w-[110px]
                     aspect-square
                     flex items-center justify-center"
        >
          <span
            ref={pRef}
            className="block
                       text-[85px] md:text-[110px]
                       font-normal
                       text-[#E21B23]
                       leading-none opacity-0"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            P
          </span>
        </div>
      </div>

      {/* ========================================
          FINAL PROFILES LOGO
      ======================================== */}

      <header
        className="absolute top-0 left-0
                   w-full px-6 py-5
                   md:px-12 md:py-6
                   z-[110]
                   pointer-events-none"
      >
        <div
          className="inline-flex items-baseline
                     gap-0
                     text-[32px] md:text-[42px]
                     font-normal
                     text-[#E21B23]
                     leading-none
                     tracking-[-1px]
                     whitespace-nowrap
                     pointer-events-auto"
          style={{
            fontFamily: "Georgia, serif",
          }}
          aria-label="Profiles"
        >
          {/* Permanent P */}

          <span
            ref={logoRef}
            className="inline-block opacity-0"
          >
            P
          </span>

          {/* Remaining Letters */}

          <span
            ref={textRef}
            className="inline-block opacity-0"
          >
            rofiles
          </span>
        </div>
      </header>

    </section>
  );
}