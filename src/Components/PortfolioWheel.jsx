import React, {
  useRef,
  useState,
  useLayoutEffect,
} from "react";
import gsap from "gsap";

const images = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&q=90",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=90",
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1400&q=90",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1400&q=90",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1400&q=90",
  "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1400&q=90",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1400&q=90",
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1400&q=90",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1400&q=90",
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=1400&q=90",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1400&q=90",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1400&q=90",
];

export default function PortfolioWheel({
  start = false,
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const backgroundRef = useRef(null);
  const loaderRef = useRef(null);

  const [active, setActive] = useState(5);
  const [percent, setPercent] = useState(0);
  const [zoomedIndex, setZoomedIndex] = useState(null);

  const activeRef = useRef(5);
  const position = useRef({ value: 5 });
  const spread = useRef({ value: 0 }); // 0 = stacked, 1 = 360° circle, 2 = bottom arc
  const entrance = useRef({ value: 0 });

  const hoveredRef = useRef(null);
  const hoverOffsets = useRef(images.map(() => 0));
  const zoomedRef = useRef(null);

  const drag = useRef(null);
  const readyRef = useRef(false);
  const tweenRef = useRef(null);

  const count = images.length;

  const wrapIndex = (value) =>
    ((value % count) + count) % count;

  const wrapDistance = (d) =>
    ((((d + count / 2) % count) + count) % count) - count / 2;

  // ==========================================
  // CIRCULAR IMAGE POSITIONING (360° -> ARC)
  // ==========================================

  const renderWheel = () => {
    const stage = stageRef.current;
    if (!stage || zoomedRef.current !== null) return;

    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const mobile = width < 768;

    const isArcPhase = spread.current.value > 1;
    const t = Math.min(Math.max(spread.current.value - 1, 0), 1);

    const introRadius = mobile
      ? width * 0.32
      : Math.min(width * 0.2, height * 0.3);

    const arcRadius = mobile
      ? width * 0.85
      : Math.min(width * 0.54, height * 0.92);

    const radius = introRadius + (arcRadius - introRadius) * t;

    const introAngleStep = 360 / count;
    const arcAngleStep = mobile ? 19 : 13.5;
    const angleStep = introAngleStep + (arcAngleStep - introAngleStep) * t;

    const centerX = width / 2;

    const introCenterY = height * 0.52;
    const arcCenterY = mobile ? height * 1.05 : height * 1.24;
    const centerY = introCenterY + (arcCenterY - introCenterY) * t;

    const initialFan = Math.min(spread.current.value, 1);

    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      const rawDist = index - position.current.value;
      const distance = isArcPhase
        ? wrapDistance(rawDist)
        : index - (count - 1) / 2;

      const hoverShift = hoverOffsets.current[index] || 0;
      const angle = (distance * angleStep + hoverShift) * initialFan;
      const radians = (angle * Math.PI) / 180;

      const isHovered = hoveredRef.current === index && readyRef.current;
      const lift = isHovered ? 22 : 0;

      const x = centerX + Math.sin(radians) * (radius + lift);

      const y =
        centerY -
        Math.cos(radians) * (radius + lift) * initialFan -
        (1 - initialFan) * 35 +
        (1 - entrance.current.value) * 240;

      const isActive = Math.abs(distance) < 0.5;

      const baseScale = isArcPhase
        ? 1 - Math.min(Math.abs(distance) * 0.025, 0.16) + (isActive ? 0.05 : 0)
        : 0.72;

      gsap.set(card, {
        x,
        y,
        xPercent: -50,
        yPercent: -50,
        rotation: angle,
        scale: isHovered ? baseScale + 0.08 : baseScale,
        zIndex: isHovered
          ? 200
          : 100 - Math.round(Math.abs(distance) * 10),
        transformOrigin: "center center",
        opacity: isArcPhase && Math.abs(angle) > 85 ? 0 : 1,
      });
    });

    if (isArcPhase) {
      const nextActive = wrapIndex(Math.round(position.current.value));
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }
    }
  };

  // ==========================================
  // HOVER FAN-OUT INTERACTION
  // ==========================================

  const handleCardEnter = (index) => {
    if (!readyRef.current || zoomedRef.current !== null || drag.current?.moved) return;

    hoveredRef.current = index;

    images.forEach((_, i) => {
      const dist = wrapDistance(i - index);
      let targetShift = 0;

      if (dist !== 0 && Math.abs(dist) <= 3) {
        targetShift = dist > 0 ? 5.2 / Math.abs(dist) : -5.2 / Math.abs(dist);
      }

      gsap.to(hoverOffsets.current, {
        [i]: targetShift,
        duration: 0.38,
        ease: "power2.out",
        onUpdate: renderWheel,
      });
    });
  };

  const handleCardLeave = () => {
    if (!readyRef.current || zoomedRef.current !== null) return;

    hoveredRef.current = null;

    images.forEach((_, i) => {
      gsap.to(hoverOffsets.current, {
        [i]: 0,
        duration: 0.42,
        ease: "power2.out",
        onUpdate: renderWheel,
      });
    });
  };

  // ==========================================
  // CLICK CARD -> ZOOM PORTRAIT / CLOSE LOOK
  // ==========================================

  const openCardZoom = (index) => {
    if (!readyRef.current || zoomedRef.current !== null) return;

    tweenRef.current?.kill();
    zoomedRef.current = index;
    setZoomedIndex(index);
    setActive(index);
    activeRef.current = index;
    hoveredRef.current = null;

    const stage = stageRef.current;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const mobile = width < 768;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      if (i === index) {
        gsap.to(card, {
          x: width * 0.5,
          y: height * 0.52,
          xPercent: -50,
          yPercent: -50,
          rotation: 0,
          scale: mobile ? 2.1 : 2.35,
          zIndex: 300,
          duration: 0.85,
          ease: "power4.inOut",
        });
      } else {
        gsap.to(card, {
          y: "+=160",
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
      }
    });

    gsap.to(backgroundRef.current, {
      opacity: 0.2,
      scale: 1.04,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  const closeCardZoom = () => {
    if (zoomedRef.current === null) return;

    const currentIdx = zoomedRef.current;
    zoomedRef.current = null;
    setZoomedIndex(null);
    hoverOffsets.current = images.map(() => 0);

    let diff = currentIdx - wrapIndex(position.current.value);
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    position.current.value += diff;

    gsap.to(backgroundRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: "power2.out",
    });

    const stage = stageRef.current;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const mobile = width < 768;
    const radius = mobile
      ? width * 0.85
      : Math.min(width * 0.54, height * 0.92);
    const angleStep = mobile ? 19 : 13.5;
    const centerX = width / 2;
    const centerY = mobile ? height * 1.05 : height * 1.24;

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const distance = wrapDistance(index - position.current.value);
      const angle = distance * angleStep;
      const radians = (angle * Math.PI) / 180;
      const isActive = Math.abs(distance) < 0.5;

      gsap.to(card, {
        x: centerX + Math.sin(radians) * radius,
        y: centerY - Math.cos(radians) * radius,
        xPercent: -50,
        yPercent: -50,
        rotation: angle,
        scale:
          1 -
          Math.min(Math.abs(distance) * 0.025, 0.16) +
          (isActive ? 0.05 : 0),
        zIndex: 100 - Math.round(Math.abs(distance) * 10),
        opacity: Math.abs(angle) > 85 ? 0 : 1,
        duration: 0.85,
        ease: "power4.inOut",
      });
    });
  };

  // ==========================================
  // ROTATE IMAGE WHEEL
  // ==========================================

  const moveTo = (index) => {
    if (!readyRef.current || zoomedRef.current !== null) return;

    tweenRef.current?.kill();

    tweenRef.current = gsap.to(position.current, {
      value: index,
      duration: 1,
      ease: "power3.out",
      onUpdate: renderWheel,
    });
  };

  // ==========================================
  // HERO INTRO ANIMATION (000 -> 100% -> 360° -> ARC)
  // ==========================================

  useLayoutEffect(() => {
    if (!start) return;

    const ctx = gsap.context(() => {
      spread.current.value = 0;
      entrance.current.value = 0;
      readyRef.current = false;
      zoomedRef.current = null;
      setZoomedIndex(null);

      renderWheel();

      gsap.set(stageRef.current, {
        autoAlpha: 0,
      });

      gsap.set(backgroundRef.current, {
        opacity: 0,
        scale: 1.08,
      });

      gsap.set(loaderRef.current, {
        autoAlpha: 1,
      });

      const counterObj = { val: 0 };
      const tl = gsap.timeline();

      // 1. Cards become visible
      tl.to(stageRef.current, {
        autoAlpha: 1,
        duration: 0.3,
      });

      // 2. Stacked photographs rise upward
      tl.to(
        entrance.current,
        {
          value: 1,
          duration: 0.8,
          ease: "power3.out",
          onUpdate: renderWheel,
        },
        "<"
      );

      // 3. 000 -> 100% counter + 360° circle fan spread
      tl.to(
        counterObj,
        {
          val: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => setPercent(Math.round(counterObj.val)),
        },
        0.1
      );

      tl.to(
        spread.current,
        {
          value: 1,
          duration: 1.5,
          ease: "power3.out",
          onUpdate: renderWheel,
        },
        0.15
      );

      // 4. Loader fades out while 360° circle expands into lower semicircle wheel
      tl.to(
        loaderRef.current,
        {
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "+=0.1"
      );

      tl.to(
        spread.current,
        {
          value: 2,
          duration: 1.35,
          ease: "power4.inOut",
          onUpdate: renderWheel,
        },
        "<"
      );

      // 5. Full background photograph reveal
      tl.to(
        backgroundRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power2.out",
        },
        "-=1.0"
      );

      tl.call(() => {
        readyRef.current = true;
      });
    }, sectionRef);

    const resizeObserver = new ResizeObserver(renderWheel);
    if (stageRef.current) resizeObserver.observe(stageRef.current);

    return () => {
      resizeObserver.disconnect();
      tweenRef.current?.kill();
      readyRef.current = false;
      ctx.revert();
    };
  }, [start]);

  // ==========================================
  // BACKGROUND IMAGE TRANSITION
  // ==========================================

  useLayoutEffect(() => {
    if (!readyRef.current || zoomedRef.current !== null) return;

    const tween = gsap.fromTo(
      backgroundRef.current,
      {
        opacity: 0.45,
        scale: 1.035,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
      }
    );

    return () => tween.kill();
  }, [active]);

  // ==========================================
  // DRAG INTERACTION
  // ==========================================

  const handlePointerDown = (event) => {
    if (!readyRef.current || zoomedRef.current !== null) return;

    tweenRef.current?.kill();

    drag.current = {
      x: event.clientX,
      start: position.current.value,
      moved: false,
    };
  };

  const handlePointerMove = (event) => {
    if (!drag.current || zoomedRef.current !== null) return;

    const delta = event.clientX - drag.current.x;

    if (Math.abs(delta) > 5) {
      drag.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    if (!drag.current.moved) return;

    position.current.value = drag.current.start - delta / 120;
    renderWheel();
  };

  const handlePointerUp = () => {
    if (!drag.current) return;

    const moved = drag.current.moved;
    drag.current = null;

    if (moved) {
      moveTo(Math.round(position.current.value));
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`fixed inset-0
        overflow-hidden bg-white
        transition-opacity duration-500
        ${
          start
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
    >
      {/* ========================================
          INTRO PERCENTAGE COUNTER (000 -> 100%)
      ======================================== */}

      <div
        ref={loaderRef}
        className="absolute inset-0 z-20
                   flex items-start justify-end px-6 py-5 md:px-12 md:py-6 pointer-events-none"
      >
        <div className="text-3xl md:text-5xl font-light tracking-tighter text-black tabular-nums">
          {String(percent).padStart(3, "0")}
          <span className="text-sm md:text-lg ml-0.5">%</span>
        </div>
      </div>

      {/* ========================================
          FULL HERO BACKGROUND PHOTOGRAPH (NO TOP WHITE GAP)
      ======================================== */}

      <div
        ref={backgroundRef}
        className="absolute inset-0 overflow-hidden opacity-0"
      >
        <img
          src={images[active]}
          alt=""
          draggable={false}
          className="w-full h-full
                     object-cover object-center"
        />

        {/* Top gradient so "Profiles" logo stays crisp & readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/55" />
      </div>

      {/* ========================================
          CIRCULAR PHOTOGRAPH WHEEL (SMALLER & CRISP CARDS)
      ======================================== */}

      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`absolute inset-0
                   overflow-hidden
                   select-none invisible z-30
                   ${zoomedIndex === null ? "cursor-grab active:cursor-grabbing" : ""}`}
        style={{
          touchAction: "pan-y",
        }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            ref={(element) => {
              cardsRef.current[index] = element;
            }}
            onMouseEnter={() => handleCardEnter(index)}
            onMouseLeave={handleCardLeave}
            onClick={() => {
              if (drag.current?.moved) return;
              if (zoomedIndex === index) {
                closeCardZoom();
              } else {
                openCardZoom(index);
              }
            }}
            className="absolute top-0 left-0
                       w-[95px] h-[140px]
                       sm:w-[115px] sm:h-[170px]
                       lg:w-[135px] lg:h-[195px]
                       xl:w-[155px] xl:h-[225px]
                       rounded-[4px]
                       overflow-hidden
                       shadow-[0_14px_35px_rgba(0,0,0,0.4)]
                       cursor-pointer"
            style={{
              willChange: "transform",
            }}
          >
            {/* FULL IMAGE — NO WHITE SPACE */}
            <img
              src={image}
              alt=""
              draggable={false}
              className="block w-full h-full
                         object-cover object-center
                         pointer-events-none"
            />

            {/* CLOSE BUTTON WHEN ZOOMED */}
            {zoomedIndex === index && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeCardZoom();
                }}
                className="absolute bottom-2.5 left-1/2 -translate-x-1/2
                           px-2.5 py-1 rounded-full
                           bg-white/95 backdrop-blur-md
                           text-[7px] uppercase tracking-widest text-black
                           shadow-md hover:bg-black hover:text-white transition-colors"
              >
                Close
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}