import React, {
  useRef,
  useLayoutEffect,
  useId,
  useState,
} from "react";

import gsap from "gsap";

const VIDEO = "/Video/Images/hero.mp4";

const WHATSAPP_NUMBER = "919425064293";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello, I would like to know more about your design and printing services."
);

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function CreativeBox() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const outlineRef = useRef(null);
  const overlayRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const maskId = `profilesMask-${useId().replace(/:/g, "")}`;

  useLayoutEffect(() => {
    let cancelled = false;
    let ctx;

    const startAnimation = async () => {
      await Promise.allSettled([
        document.fonts.load('400 460px "Anton"'),
      ]);

      if (cancelled) return;

      ctx = gsap.context(() => {
        const video = videoRef.current;
        const text = textRef.current;
        const outline = outlineRef.current;
        const overlay = overlayRef.current;

        gsap.set([text, outline], {
          scale: 0.92,
          opacity: 0,
          svgOrigin: "800 450",
        });

        gsap.set(overlay, {
          opacity: 1,
        });

        video.play().catch(() => {});

        const tl = gsap.timeline();

        // TYPOGRAPHY REVEAL

        tl.to([text, outline], {
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        });

        // HOLD TYPOGRAPHY

        tl.to({}, {
          duration: 1.8,
        });

        // CENTER ZOOM

        tl.addLabel("zoom");

        tl.to(
          [text, outline],
          {
            scale: 30,
            duration: 2.5,
            ease: "power3.inOut",
          },
          "zoom"
        );

        // OUTLINE FADE

        tl.to(
          outline,
          {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "zoom+=0.2"
        );

        // FULL VIDEO REVEAL

        tl.to(
          overlay,
          {
            opacity: 0,
            duration: 1.2,
            ease: "power2.inOut",
          },
          "zoom+=0.5"
        );

        tl.set(overlay, {
          display: "none",
        });

      }, containerRef);
    };

    startAnimation();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const textStyle = {
    x: 800,
    y: 610,
    textAnchor: "middle",
    fontFamily: "Anton, Impact, sans-serif",
    fontSize: 460,
    fontWeight: 400,
    textLength: 1440,
    lengthAdjust: "spacingAndGlyphs",
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="
        relative
        w-full h-[100svh]
        overflow-hidden
        bg-white
      "
    >

      {/* GOOGLE FONTS */}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');

        .profiles-interface {
          font-family: "Manrope", sans-serif;
        }

        .profiles-logo {
          font-family: "Space Grotesk", sans-serif;
          font-weight: 700;
          letter-spacing: -2px;
        }

        .profiles-navbar::before {
          content: "";
          position: absolute;
          left: -24px;
          top: 0;
          width: 24px;
          height: 24px;
          background: transparent;
          border-top-right-radius: 24px;
          box-shadow: 6px -6px 0 6px #ffffff;
          pointer-events: none;
        }

        .profiles-navbar::after {
          content: "";
          position: absolute;
          right: -24px;
          top: 0;
          width: 24px;
          height: 24px;
          background: transparent;
          border-top-left-radius: 24px;
          box-shadow: -6px -6px 0 6px #ffffff;
          pointer-events: none;
        }
      `}</style>

      {/* VIDEO FRAME */}

      <div
        className="
          absolute
          inset-[12px]
          rounded-[16px]
          overflow-hidden
          bg-black
        "
      >

        {/* BACKGROUND VIDEO */}

        <video
          ref={videoRef}
          src={VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          className="
            block
            w-full h-full
            object-cover object-center
            pointer-events-none
            select-none
          "
        />

        {/* TYPOGRAPHY MASK */}

        <svg
          ref={overlayRef}
          className="
            absolute inset-0
            w-full h-full
            pointer-events-none
            z-10
          "
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            overflow: "visible",
          }}
          role="img"
          aria-label="Profiles"
        >

          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              maskContentUnits="userSpaceOnUse"
              x="-10000"
              y="-10000"
              width="21600"
              height="20900"
              style={{
                maskType: "luminance",
              }}
            >

              <rect
                x="-10000"
                y="-10000"
                width="21600"
                height="20900"
                fill="white"
              />

              <g ref={textRef} opacity="0">
                <text
                  {...textStyle}
                  fill="black"
                >
                  PROFILES
                </text>
              </g>

            </mask>
          </defs>

          {/* WHITE BACKGROUND */}

          <rect
            x="-10000"
            y="-10000"
            width="21600"
            height="20900"
            fill="#FFFFFF"
            mask={`url(#${maskId})`}
          />

          {/* BLACK TYPOGRAPHY OUTLINE */}

          <g ref={outlineRef} opacity="0">
            <text
              {...textStyle}
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            >
              PROFILES
            </text>
          </g>

        </svg>

      </div>

      {/* TOP LEFT PROFILES LOGO */}

      <a
        href="#home"
        className="
          profiles-logo
          absolute
          top-[12px] left-[12px]
          z-40
          bg-white
          text-[#E21B23]
          text-[30px]
          md:text-[38px]
          leading-none
          px-5 py-3
          rounded-br-[22px]
        "
      >
        Profiles
      </a>

      {/* TOP CENTER NAVBAR */}

      <div
        className="
          profiles-interface
          absolute
          top-[12px] left-1/2
          -translate-x-1/2
          z-40
        "
      >

        {/* DESKTOP NAVBAR */}

        <nav
          className="
            profiles-navbar
            relative
            hidden lg:flex
            items-center justify-center
            gap-10
            px-12 py-5
            bg-white
            rounded-b-[24px]
            whitespace-nowrap
          "
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
                text-[12px]
                font-semibold
                text-black
                hover:text-[#E21B23]
                transition-colors
                duration-300
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

      </div>

      {/* MOBILE NAVBAR */}

      <div
        className="
          profiles-interface
          absolute
          top-[12px] right-[12px]
          z-40
          lg:hidden
          bg-white
          rounded-bl-[22px]
          px-6 py-4
        "
      >

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="
            flex items-center gap-3
            text-black text-xs
            font-semibold
          "
        >
          {menuOpen ? "Close" : "Menu"}

          <span className="flex flex-col gap-[5px]">
            <span className="w-5 h-px bg-black" />
            <span className="w-5 h-px bg-black" />
          </span>
        </button>

        {menuOpen && (
          <nav
            className="
              absolute
              top-full right-0
              mt-2 w-[230px]
              bg-white
              rounded-2xl
              shadow-xl
              p-6
              flex flex-col gap-5
            "
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="
                  text-sm
                  font-medium
                  text-black
                  hover:text-[#E21B23]
                "
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

      </div>

      {/* BOTTOM RIGHT CONTENT */}

      <div
        className="
          profiles-interface
          absolute
          bottom-8 right-8
          md:bottom-12 md:right-12
          z-30
          w-[calc(100%-64px)]
          sm:w-[300px]
          text-white
          bg-black/45
          backdrop-blur-sm
          rounded-[18px]
          p-5
          md:p-6
          pointer-events-auto
        "
      >

        <h2
          className="
            text-[22px]
            md:text-[26px]
            font-semibold
            leading-tight
            tracking-[-0.8px]
            mb-3
          "
        >
          Complete Design Solutions.
        </h2>

        <p
          className="
            text-[13px]
            md:text-[14px]
            leading-relaxed
            text-white/85
            mb-5
          "
        >
          From creative ideas to exceptional
          printed experiences.
        </p>

        {/* WHATSAPP BUTTON */}

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Profiles on WhatsApp"
          className="
            group
            relative
            inline-flex items-center
            justify-between
            gap-6
            bg-white
            text-black
            rounded-full
            pl-5 pr-[5px]
            py-[5px]
            text-[12px]
            font-semibold
            transition-all
            duration-300
            hover:bg-[#E21B23]
            hover:text-white
            cursor-pointer
            pointer-events-auto
            no-underline
          "
        >

          Reach on WhatsApp

          <span
            className="
              flex items-center justify-center
              w-9 h-9
              rounded-full
              bg-[#101010]
              text-white
              transition-transform
              duration-300
              group-hover:rotate-12
            "
          >

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 17L17 7M7 7H17V17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </span>

        </a>

      </div>

    </section>
  );
}