import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    name: "Visiting Cards",
    description: "Make the first impression.",
    image: "/Video/Images/visiting.png",
    color: "#D9C9B8",
  },
  {
    name: "Brochures",
    description: "Designed to communicate.",
    image: "/Video/Images/brochure.png",
    color: "#C9C9C9",
  },
  {
    name: "Books & Catalogues",
    description: "Stories brought to life.",
    image: "/Video/Images/books.jpg",
    color: "#B7BDA9",
  },
  {
    name: "Packaging",
    description: "Designed to stand out.",
    image: "/Video/Images/carrybag.png",
    color: "#D8B5A5",
  },
  {
    name: "Wedding Invitations",
    description: "Made for special moments.",
    image: "/Video/Images/weddinginvite.png",
    color: "#E5D8C4",
  },
  {
    name: "Corporate Stationery",
    description: "Consistency in every detail.",
    image: "/Video/Images/branding.png",
    color: "#BFC9D0",
  },
  {
    name: "3D Lamps",
    description: "Creativity beyond paper.",
    image: "/Video/Images/lamp.jpg",
    color: "#C6B8A4",
  },
  {
    name: "Banners & Signage",
    description: "Make your presence visible.",
    image: "/Video/Images/banner.jpg",
    color: "#D3C4B8",
  },
];

export default function PortfolioWheel() {
  const sectionRef = useRef(null);
  const pageRef = useRef(null);
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  const trackRef = useRef(null);
  const rowRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const page = pageRef.current;
      const content = contentRef.current;
      const track = trackRef.current;

      const rows = rowRefs.current.filter(Boolean);

      const getHeight = () => section.clientHeight;

      // INITIAL POSITION

    gsap.set(page, {
  yPercent: 105,
  rotation: 4.5,
  scale: 0.90,
  transformOrigin: "center top",
  borderRadius: "28px 28px 0px 0px",
});

      gsap.set(content, {
        y: 0,
      });

      // PERSPECTIVE EFFECT

      const updatePerspective = () => {
        const pageRect = page.getBoundingClientRect();

        const focus =
          pageRect.top + pageRect.height * 0.32;

        rows.forEach((row) => {
          const rect = row.getBoundingClientRect();

          const rowCenter =
            rect.top + rect.height / 2;

          const distance =
            (rowCenter - focus) /
            (pageRect.height * 0.75);

          const depth = Math.max(0, distance);

          const scale = Math.max(
            0.15,
            1 - Math.pow(depth, 1.5) * 0.85
          );

         

          const inner = row.querySelector(
            ".product-row-inner"
          );

         gsap.set(inner, {
  scale,
  opacity: 1,
  transformOrigin: "center center",
});
        });
      };

      // TOTAL PRODUCT MOVEMENT

      const getTravel = () => {
        const lastRow = rows[rows.length - 1];

        return Math.max(
          0,
          track.offsetTop +
            lastRow.offsetTop +
            lastRow.offsetHeight / 2 -
            getHeight() * 0.32
        );
      };

      // SINGLE SCROLL TIMELINE

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },

        onUpdate: updatePerspective,

        scrollTrigger: {
          trigger: section,

          start: "top top",

          end: () =>
            `+=${getHeight() * 2 + PRODUCTS.length * 350}`,

          pin: true,

          pinSpacing: true,

          scrub: 1.2,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          onRefresh: updatePerspective,
        },
      });

      // PHASE 01
      // WHITE PAGE SLIDES OVER HERO

      timeline.to(page, {
  yPercent: 0,
  rotation: 0,
  scale: 1,
  duration: 2.5,
  ease: "none",
});

      // PHASE 02
      // PAGE FULLY VISIBLE

      timeline.to(page, {
        borderRadius: "0px",
        duration: 0.5,
      });

      // SMALL SCROLL HOLD

      timeline.to({}, {
        duration: 0.6,
      });

      // PHASE 03
      // HEADING AND PRODUCTS MOVE UP

      timeline.to(content, {
        y: () => -getTravel(),
        duration: 8,
      });

      // PHASE 04
      // LAST PRODUCT HOLD

      timeline.to({}, {
        duration: 0.8,
      });

      updatePerspective();

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="
        relative
        z-20
        w-full
        h-[100svh]
        overflow-hidden
        pointer-events-none
      "
    >

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:wght@400;500&display=swap');

        .portfolio-page {
          font-family: "Manrope", sans-serif;
          will-change: transform;
        }

        .portfolio-heading {
          font-family: "Playfair Display", serif;
        }

        .product-row-inner {
          will-change: transform, opacity;
        }

        .portfolio-content {
          will-change: transform;
        }
      `}</style>

      {/* WHITE PORTFOLIO PAGE */}

      <div
        ref={pageRef}
        className="
          portfolio-page
          absolute
          inset-0
          w-full
          h-full
          bg-[#FAFAFA]
          text-[#151515]
          overflow-hidden
          pointer-events-auto
        "
      >

        {/* SCROLLING CONTENT */}

        <div
          ref={contentRef}
          className="
            portfolio-content
            relative
            w-full
          "
        >

          {/* TOP LABEL */}

          <div
            className="
              flex
              items-center
              justify-between
              px-6
              md:px-12
              pt-8
              text-[11px]
              font-medium
            "
          >
            <span>Our Products</span>
            <span>Chapter 01</span>
          </div>

          {/* MAIN HEADING */}

          <div
            ref={headingRef}
            className="
              px-6
              md:px-12
              pt-10
              md:pt-14
              pb-6
              md:pb-8
            "
          >

            <h1
              className="
                portfolio-heading
                text-[clamp(38px,6.5vw,105px)]
                font-normal
                leading-[0.98]
                tracking-[-0.055em]
                uppercase
              "
            >
              Ideas made
              <br />
              tangible.
            </h1>

            <p
              className="
                mt-5
                text-[12px]
                md:text-sm
                text-black/50
              "
            >
              From paper to possibilities.
            </p>

          </div>

          {/* PRODUCTS LIST */}

          <div
            ref={trackRef}
            className="
              relative
              w-full
              px-6
              md:px-12
            "
          >

            {PRODUCTS.map((product, index) => (

              <div
                key={product.name}

                ref={(el) => {
                  rowRefs.current[index] = el;
                }}

                className="
                  relative
                  w-full
                  h-[110px]
                  md:h-[145px]
                  flex
                  items-center
                "
              >

                <div
                  className="
                    product-row-inner
                    relative
                    w-full
                    grid
                    grid-cols-[1fr_1fr_1fr]
                    items-center
                    gap-3
                    md:gap-12
                    border-t
                    border-black/15
                    py-3
                  "
                >

                  {/* LEFT — PRODUCT NAME */}

                  <div
                    className="
                      flex
                      flex-col
                      justify-between
                      h-full
                      py-2
                    "
                  >

                    <div>

                      <span
                        className="
                          text-[9px]
                          md:text-[11px]
                          text-black/45
                        "
                      >
                        Product
                      </span>

                      <h2
                        className="
                          text-[12px]
                          md:text-[19px]
                          font-semibold
                          leading-tight
                          mt-1
                        "
                      >
                        {product.name}
                      </h2>

                    </div>

                    <span
                      className="
                        text-[10px]
                        md:text-xs
                        text-black/40
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  {/* CENTER — PRODUCT IMAGE */}

                  <div
                    className="
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <div
                      className="
                        relative
                        w-full
                        max-w-[200px]
                        aspect-[1.65]
                        overflow-hidden
                      "

                      style={{
                        backgroundColor: product.color,
                      }}
                    >

                      {/* PLACEHOLDER */}

                      <div
                        className="
                          absolute
                          inset-0
                          flex
                          items-center
                          justify-center
                          px-2
                          text-center
                          text-[9px]
                          md:text-xs
                          font-medium
                          text-black/60
                        "
                      >
                        {product.name}
                      </div>

                      {/* PRODUCT IMAGE */}

                      <img
                        src={product.image}
                        alt={product.name}
                        draggable={false}

                        onError={(e) => {
                          e.currentTarget.style.display =
                            "none";
                        }}

                        className="
  absolute
  inset-0
  w-full
  h-full
  object-cover
  object-center
  scale-[1.3]
  select-none
"
                      />

                    </div>

                  </div>

                  {/* RIGHT — DESCRIPTION */}

                  <div
                    className="
                      flex
                      items-center
                      justify-end
                    "
                  >

                    <p
                      className="
                        w-full
                        max-w-[240px]
                        text-[10px]
                        md:text-[13px]
                        leading-relaxed
                        text-black/60
                      "
                    >
                      {product.description}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* BOTTOM PERSPECTIVE FADE */}

       

      </div>

    </section>
  );
}