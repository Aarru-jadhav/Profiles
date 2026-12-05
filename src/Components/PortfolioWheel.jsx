import React from "react";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export default function PortfolioWheel({
  start = false,
}) {
  if (!start) return null;

  return (
    <section
      id="portfolio"
      className="relative w-full h-[100svh] bg-white
                 flex items-center justify-center"
    >

      {/* WHATSAPP BUTTON */}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-5 md:top-6
                   right-5 md:right-10
                   flex items-center gap-3
                   rounded-full bg-[#F0F0F0]
                   p-1.5 pr-4 md:pr-6
                   text-xs z-50"
      >
        <span
          className="w-8 h-8 rounded-full
                     bg-[#25D366] text-white
                     flex items-center justify-center"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M20 11.5a8 8 0 0 1-12 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z" />
            <path d="M8 7c-3 4 5 12 9 8l-3-2-2 1-3-3 1-2Z" />
          </svg>
        </span>

        <span>Reach on WhatsApp</span>
      </a>

      {/* CENTER PROFILES */}

      <div className="flex flex-col items-center text-center">

        <h1
          className="text-[clamp(65px,10vw,165px)]
                     leading-[1.15]
                     tracking-[-0.045em]
                     text-[#E21B23]
                     font-normal"
          style={{
            fontFamily: "Georgia, serif",
          }}
        >
          Profiles
        </h1>

        <p
          className="mt-3 text-[11px]
                     md:text-lg text-[#555]"
        >
          Complete Designing Solutions
        </p>

      </div>

    </section>
  );
}