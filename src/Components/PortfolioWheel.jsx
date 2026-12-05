import React, {
  useRef,
  useLayoutEffect,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ASSETS = "/Video/Images";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const products = [
  {
    src: `${ASSETS}/carrybag.png`,
    width: "39%",
    left: "35%",
    top: "0%",
    rotation: 10,
  },
  {
    src: `${ASSETS}/brochure.png`,
    width: "43%",
    left: "12%",
    top: "28%",
    rotation: -12,
  },
  {
    src: `${ASSETS}/visitingcard.png`,
    width: "33%",
    left: "0%",
    top: "60%",
    rotation: -8,
  },
  {
    src: `${ASSETS}/letterhead.png`,
    width: "38%",
    left: "49%",
    top: "48%",
    rotation: 12,
  },
  {
    src: `${ASSETS}/packaging.png`,
    width: "28%",
    left: "69%",
    top: "15%",
    rotation: 8,
  },
];

export default function PortfolioWheel({
  start = false,
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const handRef = useRef(null);
  const handFloatRef = useRef(null);

  const productsGroupRef = useRef(null);
  const productsRef = useRef([]);
  const floatRefs = useRef([]);

  const titleRef = useRef(null);
  const lettersRef = useRef([]);
  const subtitleRef = useRef(null);

  const orbRef = useRef(null);

  useLayoutEffect(() => {
    if (!start) return;

    const section = sectionRef.current;
    const stage = stageRef.current;

    const ctx = gsap.context(() => {
      const hand = handRef.current;
      const group = productsGroupRef.current;
      const items = productsRef.current;

      // =====================================
      // INITIAL STATE
      // =====================================

      gsap.set(stage, {
        autoAlpha: 1,
      });

      gsap.set(orbRef.current, {
        opacity: 1,
        scale: 1,
        rotation: 0,
      });

      gsap.set(lettersRef.current, {
        yPercent: 0,
        opacity: 1,
      });

      gsap.set(subtitleRef.current, {
        y: 0,
        opacity: 1,
      });

      gsap.set(titleRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
      });

      // Hand starts outside the screen

      gsap.set(hand, {
        xPercent: -115,
        rotation: -5,
        opacity: 1,
        transformOrigin: "left center",
      });

      // Products start outside right edge

      gsap.set(group, {
        xPercent: 120,
        opacity: 1,
      });

      gsap.set(items, {
        opacity: 0,
        x: 40,
        y: 20,
        scale: 0.85,

        rotation: (i) =>
          products[i].rotation + 10,
      });

      // =====================================
      // SCROLL BASED HERO TIMELINE
      // =====================================

const tl = gsap.timeline({
  defaults: {
    ease: "none",
  },

  scrollTrigger: {
    trigger: section,
    start: "top top",
    end: () => "+=" + window.innerHeight * 3,
    scrub: 0.6,
    pin: stage,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers: false,
  },
});

// HAND ENTERS FROM LEFT

tl.to(
  hand,
  {
    xPercent: 0,
    rotation: 0,
    duration: 2.8,
    ease: "power2.inOut",
  },
  0
);

      // =====================================
      // PRODUCTS ENTER FROM RIGHT
      // =====================================

      tl.to(
        group,
        {
          xPercent: 0,
          duration: 2.8,
          ease: "power2.inOut",
        },
        0
      );

      // Individual stationery animation

      tl.to(
        items,
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,

          rotation: (i) =>
            products[i].rotation,

          duration: 1.7,
          stagger: 0.12,
          ease: "power2.out",
        },
        0.3
      );

      // =====================================
      // PROFILES TEXT FADES OUT
      // =====================================

      tl.to(
        titleRef.current,
        {
          opacity: 0,
          scale: 0.98,
          filter: "blur(5px)",
          duration: 1,
          ease: "power2.inOut",
        },
        1.45
      );

      // =====================================
      // SCROLL BASED FLOATING MOVEMENT
      // =====================================

      floatRefs.current.forEach((item, i) => {
        tl.to(
          item,
          {
            y: -(5 + i * 2),
            rotation: 2,
            duration: 1.2,
          },
          2.8
        );
      });

      tl.to(
        handFloatRef.current,
        {
          y: -5,
          duration: 1.2,
        },
        2.8
      );

      tl.to(
        orbRef.current,
        {
          rotation: 20,
          scale: 1.08,
          duration: 1.2,
        },
        2.8
      );

      // =====================================
      // HOLD FINAL COMPOSITION
      // =====================================

      tl.to({}, {
        duration: 1.2,
      });

      // =====================================
      // HERO EXIT ON SCROLL
      // =====================================

      tl.addLabel("exit");

      tl.to(
        hand,
        {
          xPercent: -45,
          opacity: 0,
          duration: 1,
        },
        "exit"
      );

      tl.to(
        group,
        {
          xPercent: 45,
          opacity: 0,
          duration: 1,
        },
        "exit"
      );

      tl.to(
        orbRef.current,
        {
          opacity: 0,
          duration: 1,
        },
        "exit"
      );

    }, section);

    // Refresh after images load

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const images = Array.from(
      section.querySelectorAll("img")
    );

    images.forEach((img) => {
      img.addEventListener("load", refresh);
      img.addEventListener("error", refresh);
    });

    const frame = requestAnimationFrame(refresh);

    return () => {
      cancelAnimationFrame(frame);

      images.forEach((img) => {
        img.removeEventListener("load", refresh);
        img.removeEventListener("error", refresh);
      });

      ctx.revert();
    };

  }, [start]);

  if (!start) return null;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative w-full bg-white"
      style={{
        height: "400svh",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >

      {/* STICKY SCREEN */}

      <div
        ref={stageRef}
        className="sticky top-0
                   w-full h-[100svh]
                   overflow-hidden bg-white"
      >

        {/* =====================================
            ABSTRACT BACKGROUND
        ===================================== */}

        <div
          className="absolute inset-0
                     flex items-center justify-center
                     pointer-events-none"
        >
          <div
            ref={orbRef}
            className="w-[80vw] md:w-[500px]
                       aspect-square"
            style={{
              borderRadius:
                "46% 54% 58% 42% / 48% 43% 57% 52%",

              background: `
                radial-gradient(
                  ellipse at 30% 25%,
                  #ffffff 10%,
                  transparent 65%
                ),
                radial-gradient(
                  ellipse at 70% 65%,
                  rgba(226,27,35,0.10),
                  transparent 65%
                ),
                radial-gradient(
                  ellipse at 45% 85%,
                  rgba(160,175,195,0.18),
                  transparent 70%
                )
              `,

              filter: "blur(15px)",
            }}
          />
        </div>

        {/* =====================================
            REACH ON WHATSAPP
        ===================================== */}

        <div
          className="absolute top-5 md:top-6
                     right-5 md:right-10
                     z-[80]"
        >
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reach on WhatsApp"
            className="flex items-center gap-3
                       rounded-full bg-[#F0F0F0]
                       p-1.5 pr-4 md:pr-6
                       text-xs
                       hover:bg-[#E5F5EB]
                       transition-all duration-300"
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
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.882-9.885 9.882zM20.463 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
              </svg>
            </span>

            <span>
              Reach on WhatsApp
            </span>
          </a>
        </div>

        {/* =====================================
            CENTER PROFILES TEXT
        ===================================== */}

        <div
          className="absolute inset-0
                     flex items-center justify-center
                     pointer-events-none z-10"
        >
          <div
            ref={titleRef}
            className="flex flex-col items-center"
          >
            <h1
              aria-label="Profiles"
              className="flex items-baseline
                         overflow-hidden
                         text-[clamp(65px,10vw,165px)]
                         leading-[1.15]
                         tracking-[-0.045em]
                         text-[#E21B23] font-normal"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              {"Profiles".split("").map((letter, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    lettersRef.current[i] = el;
                  }}
                  className="inline-block"
                >
                  {letter}
                </span>
              ))}
            </h1>

            <p
              ref={subtitleRef}
              className="mt-3 text-[11px]
                         md:text-lg text-[#555]"
            >
              Complete Designing Solutions
            </p>
          </div>
        </div>

        {/* =====================================
            HUMAN HAND — LEFT
        ===================================== */}

        <div
          ref={handRef}
          className="absolute
                     left-[-4%] md:left-[-3%]
                     top-1/2
                     w-[58%] md:w-[53%]
                     z-20 pointer-events-none"
          style={{
            willChange: "transform",
          }}
        >
          <div className="-translate-y-1/2">
            <div ref={handFloatRef}>
              <img
                src={`${ASSETS}/hand.png`}
                alt=""
                draggable={false}
                className="block w-full h-auto
                           object-contain select-none"
              />
            </div>
          </div>
        </div>

        {/* =====================================
            STATIONERY — RIGHT
        ===================================== */}

        <div
          ref={productsGroupRef}
          className="absolute
                     right-[-2%] md:right-[-1%]
                     top-[29%] md:top-[19%]
                     w-[54%] md:w-[50%]
                     h-[42%] md:h-[63%]
                     z-20 pointer-events-none"
          style={{
            willChange: "transform",
          }}
        >
          {products.map((product, index) => (
            <div
              key={product.src}
              ref={(el) => {
                productsRef.current[index] = el;
              }}
              className="absolute"
              style={{
                width: product.width,
                left: product.left,
                top: product.top,
                zIndex: index + 1,
                willChange: "transform",
              }}
            >
              <div
                ref={(el) => {
                  floatRefs.current[index] = el;
                }}
              >
                <img
                  src={product.src}
                  alt=""
                  draggable={false}
                  className="block w-full h-auto
                             object-contain select-none"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}