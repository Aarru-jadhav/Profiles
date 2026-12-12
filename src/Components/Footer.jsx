
import React, { useRef, useLayoutEffect, useId } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP =
  "https://wa.me/919425064293?text=" +
  encodeURIComponent(
    "Hello Profiles! I would like to discuss a project."
  );

export default function Footer() {

  const footerRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);
  const brandRef = useRef(null);
  const bottomRef = useRef(null);

  const liquidRef = useRef(null);
  const revealBrandRef = useRef(null);
  const dropRefs = useRef([]);

  const uid = useId().replace(/:/g, "");
  const filterId = `liquid-filter-${uid}`;
  const maskId = `liquid-mask-${uid}`;

  // ==========================================
  // ORIGINAL FOOTER CONTENT REVEAL
  // ==========================================

  useLayoutEffect(() => {

    const ctx = gsap.context(() => {

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(headingRef.current, {
        y: 45,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
      });

      tl.from(
        linksRef.current.children,
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.7"
      );

      tl.from(
        brandRef.current,
        {
          y: 70,
          opacity: 0,
          duration: 1.3,
          ease: "power4.out",
        },
        "-=0.5"
      );

      tl.from(
        bottomRef.current,
        {
          opacity: 0,
          duration: 0.7,
        },
        "-=0.5"
      );

    }, footerRef);

    return () => ctx.revert();

  }, []);

  // ==========================================
  // LIQUID CURSOR ANIMATION
  // ==========================================

  useLayoutEffect(() => {

    const footer = footerRef.current;
    const svg = liquidRef.current;
    const brand = brandRef.current;
    const revealBrand = revealBrandRef.current;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) return;

    const pointer = {
      x: 0,
      y: 0,
    };

    const drops = [
  { x: 0, y: 0, radius: 45, speed: 0.30 },
  { x: 0, y: 0, radius: 38, speed: 0.25 },
  { x: 0, y: 0, radius: 30, speed: 0.20 },
  { x: 0, y: 0, radius: 22, speed: 0.15 },
  { x: 0, y: 0, radius: 15, speed: 0.12 },
  { x: 0, y: 0, radius: 8, speed: 0.10 },
];

    let targetVisibility = 0;
    let visibility = 0;
    let frameId = null;
    let inside = false;

    // Keep SVG dimensions aligned with footer

    const resize = () => {

      const width = footer.clientWidth;
      const height = footer.clientHeight;

      svg.setAttribute(
        "viewBox",
        `0 0 ${width} ${height}`
      );

    };

    resize();

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(footer);

    // Align revealed text with original Profiles text

    const syncBrand = () => {

      const footerRect = footer.getBoundingClientRect();
      const brandRect = brand.getBoundingClientRect();

      revealBrand.setAttribute(
        "x",
        brandRect.left - footerRect.left
      );

      revealBrand.setAttribute(
        "y",
        brandRect.top - footerRect.top
      );

      revealBrand.setAttribute(
        "width",
        brandRect.width
      );

      revealBrand.setAttribute(
        "height",
        brandRect.height
      );

      revealBrand.style.opacity =
        getComputedStyle(brand).opacity;

    };

    // ==========================================
    // CURSOR POSITION
    // ==========================================

    const handleMove = (event) => {

      const rect = footer.getBoundingClientRect();

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;

      if (!inside) {

        drops.forEach((drop) => {

          drop.x = pointer.x;
          drop.y = pointer.y;

        });

      }

      inside = true;
      targetVisibility = 1;

      if (frameId === null) {

        frameId = requestAnimationFrame(animate);

      }

    };

    const handleLeave = () => {

      inside = false;
      targetVisibility = 0;

    };

    // ==========================================
    // SMOOTH LIQUID MOVEMENT
    // ==========================================

    function animate() {

      visibility +=
        (targetVisibility - visibility) * 0.085;

      drops.forEach((drop, index) => {

        const target =
          index === 0
            ? pointer
            : drops[index - 1];

        drop.x +=
          (target.x - drop.x) * drop.speed;

        drop.y +=
          (target.y - drop.y) * drop.speed;

        const element = dropRefs.current[index];

        if (!element) return;

        element.setAttribute("cx", drop.x);
        element.setAttribute("cy", drop.y);

        element.setAttribute(
          "r",
          drop.radius * visibility
        );

      });

      syncBrand();

      // Stop rendering when liquid is invisible

      if (!inside && visibility < 0.002) {

        visibility = 0;

        dropRefs.current.forEach((element) => {

          element?.setAttribute("r", 0);

        });

        frameId = null;

        return;

      }

      frameId = requestAnimationFrame(animate);

    }

    footer.addEventListener(
      "pointermove",
      handleMove,
      { passive: true }
    );

    footer.addEventListener(
      "pointerleave",
      handleLeave
    );

    footer.addEventListener(
      "pointercancel",
      handleLeave
    );

    return () => {

      if (frameId !== null) {

        cancelAnimationFrame(frameId);

      }

      resizeObserver.disconnect();

      footer.removeEventListener(
        "pointermove",
        handleMove
      );

      footer.removeEventListener(
        "pointerleave",
        handleLeave
      );

      footer.removeEventListener(
        "pointercancel",
        handleLeave
      );

    };

  }, []);

  return (

    <footer
      id="contact"
      ref={footerRef}
      className="profiles-footer"
    >

      <style>{`

        /* =====================================
           MAIN FOOTER
        ===================================== */

        .profiles-footer {

          position: relative;
          isolation: isolate;
          z-index: 50;

          width: 100%;
          min-height: 100svh;

          background: #FFFFFF;
          color: #111111;

          border-radius: 28px 28px 0 0;

          overflow: hidden;

          display: flex;
          flex-direction: column;

          padding: 8vh 5vw 25px;

          font-family: "Outfit", sans-serif;

          box-sizing: border-box;

        }

        /* =====================================
           LIQUID CURSOR LAYER
        ===================================== */

        .footer-liquid-layer {

          position: absolute;

          inset: 0;

          width: 100%;
          height: 100%;

          z-index: 2;

          overflow: hidden;

          pointer-events: none;

          user-select: none;

        }

        .footer-liquid-svg {

          display: block;

          width: 100%;
          height: 100%;

          overflow: hidden;

        }

        .footer-liquid-brand {

          width: 100%;

          font-family:
            "Space Grotesk",
            "Outfit",
            sans-serif;

          font-size: 25vw;

          font-weight: 600;

          line-height: 0.95;

          letter-spacing: -0.075em;

          color: #FFFFFF;

          white-space: nowrap;

          margin: 0;

        }

        /* =====================================
           TOP CONTENT
        ===================================== */

        .footer-top {

          position: relative;

          z-index: 5;

          display: grid;

          grid-template-columns: 1.6fr 1fr;

          gap: 7vw;

          align-items: start;

        }

        .footer-eyebrow {

          font-size: 12px;

          letter-spacing: 0.15em;

          font-weight: 400;

          color: #777777;

          margin: 0 0 24px;

        }

        .footer-heading {

          font-family: "Panchang", sans-serif;

          font-size: clamp(26px, 3.6vw, 65px);

          font-weight: 400;

          line-height: 1.25;

          letter-spacing: -0.055em;

          color: #111111;

          margin: 0 0 32px;

        }

        /* =====================================
           CONTACT BUTTON
        ===================================== */

        .footer-cta {

          display: inline-flex;

          align-items: center;

          gap: 25px;

          padding: 14px 22px;

          background: #111111;

          border: 1px solid #111111;

          border-radius: 6px;

          color: #FFFFFF;

          text-decoration: none;

          font-size: 15px;

          transition:
            background 0.35s ease,
            border-color 0.35s ease;

        }

        .footer-cta:hover {

          background: #E21B23;

          border-color: #E21B23;

        }

        .footer-cta svg {

          transition: transform 0.35s ease;

        }

        .footer-cta:hover svg {

          transform: translate(3px, -3px);

        }

        /* =====================================
           NAVIGATION LINKS
        ===================================== */

        .footer-links {

          display: grid;

          grid-template-columns: 1fr 1fr;

          gap: 35px;

        }

        .footer-column {

          display: flex;

          flex-direction: column;

          align-items: flex-start;

          gap: 13px;

        }

        .footer-column h3 {

          color: #777777;

          font-size: 11px;

          font-weight: 400;

          letter-spacing: 0.13em;

          margin: 0 0 10px;

        }

        .footer-column a,
        .footer-column p {

          color: #333333;

          font-size: 15px;

          font-weight: 400;

          line-height: 1.5;

          text-decoration: none;

          margin: 0;

          transition: color 0.3s ease;

        }

        .footer-column a:hover {

          color: #E21B23;

        }

        /* =====================================
           LARGE PROFILES TYPOGRAPHY
        ===================================== */

        .footer-brand-wrapper {

          position: relative;

          z-index: 1;

          flex: 1;

          display: flex;

          align-items: flex-end;

          min-height: 240px;

          overflow: hidden;

          pointer-events: none;

          user-select: none;

        }

        .footer-brand {

          width: 100%;

          font-family:
            "Space Grotesk",
            "Outfit",
            sans-serif;

          font-size: 25vw;

          font-weight: 600;

          line-height: 0.95;

          letter-spacing: -0.075em;

          color: rgba(0, 0, 0, 0.09);

          text-align: left;

          white-space: nowrap;

          margin: 0;

        }

        /* =====================================
           COPYRIGHT SECTION
        ===================================== */

        .footer-bottom {

          position: relative;

          z-index: 5;

          display: flex;

          justify-content: space-between;

          align-items: center;

          gap: 20px;

          border-top: 1px solid rgba(0,0,0,0.15);

          margin-top: 28px;

          padding-top: 22px;

          font-size: 12px;

          color: #666666;

        }

        .footer-bottom p {

          margin: 0;

        }

        .footer-back-top {

          display: flex;

          align-items: center;

          gap: 8px;

          background: transparent;

          border: none;

          color: #111111;

          font-family: inherit;

          font-size: 12px;

          cursor: pointer;

          transition: color 0.3s ease;

        }

        .footer-back-top:hover {

          color: #E21B23;

        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 767px) {

          .profiles-footer {

            min-height: 100svh;

            padding: 50px 6vw 22px;

            border-radius: 20px 20px 0 0;

          }

          .footer-top {

            grid-template-columns: 1fr;

            gap: 45px;

          }

          .footer-heading {

            font-size: clamp(24px, 5.8vw, 42px);

          }

          .footer-eyebrow {

            font-size: 10px;

            margin-bottom: 18px;

          }

          .footer-links {

            gap: 25px;

          }

          .footer-column a,
          .footer-column p {

            font-size: 14px;

          }

          .footer-brand-wrapper {

            min-height: 180px;

          }

          .footer-brand,
          .footer-liquid-brand {

            font-size: 25vw;

          }

          .footer-bottom {

            flex-wrap: wrap;

            font-size: 10px;

            gap: 12px;

          }

          .footer-back-top {

            font-size: 11px;

          }

        }

        /* Disable cursor effect on touch devices */

        @media (pointer: coarse),
               (prefers-reduced-motion: reduce) {

          .footer-liquid-layer {

            display: none;

          }

        }

        @media (prefers-reduced-motion: reduce) {

          .footer-cta,
          .footer-cta svg,
          .footer-column a,
          .footer-back-top {

            transition: none;

          }

        }

      `}</style>

      {/* =====================================
          LIQUID CURSOR REVEAL
      ===================================== */}

      <div
        className="footer-liquid-layer"
        aria-hidden="true"
      >

        <svg
          ref={liquidRef}
          className="footer-liquid-svg"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >

          <defs>

            {/* Merge moving circles into liquid */}

            <filter
              id={filterId}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >

              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="6"
                result="blur"
              />

              <feColorMatrix
                in="blur"
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 25 -11
                "
              />

            </filter>

            {/* Liquid reveal mask */}

            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >

              <g
                fill="#FFFFFF"
                filter={`url(#${filterId})`}
              >

                {Array.from({ length: 6 }).map(
                  (_, index) => (

                    <circle
                      key={index}
                      ref={(element) => {

                        dropRefs.current[index] =
                          element;

                      }}
                      cx="0"
                      cy="0"
                      r="0"
                    />

                  )
                )}

              </g>

            </mask>

          </defs>

          {/* RED LIQUID BACKGROUND */}

          <g mask={`url(#${maskId})`}>

            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="#E21B23"
            />

            {/* WHITE PROFILES TEXT REVEAL */}

            <foreignObject
              ref={revealBrandRef}
              x="0"
              y="0"
              width="0"
              height="0"
              overflow="hidden"
            >

              <div
                xmlns="http://www.w3.org/1999/xhtml"
                className="footer-liquid-brand"
              >

                Profiles

              </div>

            </foreignObject>

          </g>

        </svg>

      </div>

      {/* =====================================
          ORIGINAL TOP SECTION
      ===================================== */}

      <div className="footer-top">

        <div ref={headingRef}>

          <p className="footer-eyebrow">

            HAVE A PROJECT IN MIND?

          </p>

          <h2 className="footer-heading">

            Let's create

            <br />

            something great

            <br />

            together.

          </h2>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-cta"
          >

            Get in touch

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >

              <path d="M5 19L19 5M5 5H19V19" />

            </svg>

          </a>

        </div>

        {/* NAVIGATION LINKS */}

        <div
          ref={linksRef}
          className="footer-links"
        >

          <div className="footer-column">

            <h3>EXPLORE</h3>

            <a href="#home">Home</a>

            <a href="#about">About Us</a>

            <a href="#services">Services</a>

            <a href="#work">Our Work</a>

          </div>

          <div className="footer-column">

            <h3>GET IN TOUCH</h3>

            <a href="tel:+919425064293">

              +91 94250 64293

            </a>

            <p>

              Indore,

              <br />

              Madhya Pradesh, India

            </p>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >

              WhatsApp ↗

            </a>

          </div>

        </div>

      </div>

      {/* =====================================
          ORIGINAL PROFILES TEXT
      ===================================== */}

      <div className="footer-brand-wrapper">

        <div
          ref={brandRef}
          className="footer-brand"
        >

          Profiles

        </div>

      </div>

      {/* =====================================
          COPYRIGHT
      ===================================== */}

      <div
        ref={bottomRef}
        className="footer-bottom"
      >

        <p>

          © {new Date().getFullYear()} Profiles.
          All rights reserved.

        </p>

        <p>Est. 1994</p>

        <button
          type="button"
          className="footer-back-top"
          onClick={() => {

            if (window.lenis?.scrollTo) {

              window.lenis.scrollTo(0);

            } else {

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });

            }

          }}
        >

          Back to top

          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >

            <path d="M12 20V4M5 11L12 4L19 11" />

          </svg>

        </button>

      </div>

    </footer>

  );

}
