
import React, { useRef, useLayoutEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Text,
  RoundedBox,
  Line,
  Environment,
} from "@react-three/drei";

import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp = (value) => Math.min(1, Math.max(0, value));

function LogoScene({ progress }) {
  const mainGroup = useRef();
  const construction = useRef();
  const outline = useRef();
  const solidLogo = useRef();
  const card = useRef();

  // Temporary custom P logo
  const shape = useMemo(() => {
    const s = new THREE.Shape();

    s.moveTo(-0.65, -1);
    s.lineTo(-0.65, 1);
    s.lineTo(0.1, 1);

    s.bezierCurveTo(
      1.15, 1,
      1.15, -0.1,
      0.1, -0.1
    );

    s.lineTo(-0.15, -0.1);
    s.lineTo(-0.15, -1);
    s.closePath();

    const hole = new THREE.Path();

    hole.moveTo(-0.15, 0.35);
    hole.lineTo(0.1, 0.35);

    hole.bezierCurveTo(
      0.55, 0.35,
      0.55, 0.6,
      0.1, 0.6
    );

    hole.lineTo(-0.15, 0.6);
    hole.closePath();

    s.holes.push(hole);

    return s;
  }, []);

  const geometry = useMemo(() => {
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 48,
      steps: 1,
    });
  }, [shape]);

  const outlinePoints = useMemo(() => {
    return shape.getPoints(100).map(
      (p) => new THREE.Vector3(p.x, p.y, 0)
    );
  }, [shape]);

  const holePoints = useMemo(() => {
    return shape.holes[0].getPoints(50).map(
      (p) => new THREE.Vector3(p.x, p.y, 0)
    );
  }, [shape]);

  const anchorPoints = [
    [-0.65, -1, 0],
    [-0.65, 1, 0],
    [0.1, 1, 0],
    [0.1, -0.1, 0],
    [-0.15, -0.1, 0],
    [-0.15, -1, 0],
    [0.85, 0.45, 0],
  ];

  useFrame((state) => {
    const p = progress.current;
    const time = state.clock.elapsedTime;

    // Stage 1: Construction grid
    const gridIn = clamp(p / 0.12);
    const gridOut = 1 - clamp((p - 0.38) / 0.17);

    construction.current.scale.setScalar(
      Math.max(0.001, gridIn * gridOut)
    );

    // Stage 2: Vector outline
    const outlineIn = clamp((p - 0.12) / 0.23);
    const outlineOut = 1 - clamp((p - 0.42) / 0.12);

    outline.current.scale.setScalar(
      Math.max(0.001, outlineIn * outlineOut)
    );

    // Stage 3: Solid 3D logo
    const logoIn = clamp((p - 0.38) / 0.17);
    const logoOut = 1 - clamp((p - 0.72) / 0.12);

    solidLogo.current.scale.setScalar(
      Math.max(0.001, logoIn * logoOut)
    );

    solidLogo.current.rotation.y =
      clamp((p - 0.45) / 0.3) * Math.PI * 2;

    solidLogo.current.rotation.x =
      Math.sin(p * Math.PI) * 0.25;

    // Stage 4: Visiting card
    const cardIn = clamp((p - 0.72) / 0.2);

    card.current.scale.setScalar(
      Math.max(0.001, cardIn)
    );

    card.current.rotation.y =
      -1.4 + cardIn * 1.15;

    card.current.rotation.x =
      0.4 - cardIn * 0.2;

    card.current.position.y =
      -0.8 + cardIn * 0.8;

    // Subtle floating movement
    mainGroup.current.position.y =
      Math.sin(time * 1.3) * 0.06;
  });

  return (
    <group ref={mainGroup}>

      {/* Construction Grid */}
      <group ref={construction} scale={0.001}>

        {Array.from({ length: 11 }, (_, i) => {
          const v = -1.5 + i * 0.3;

          return (
            <group key={i}>
              <Line
                points={[
                  [v, -1.5, -0.02],
                  [v, 1.5, -0.02],
                ]}
                color="#30343d"
                lineWidth={0.7}
              />

              <Line
                points={[
                  [-1.5, v, -0.02],
                  [1.5, v, -0.02],
                ]}
                color="#30343d"
                lineWidth={0.7}
              />
            </group>
          );
        })}

        {/* Bezier control lines */}
        <Line
          points={[
            [0.1, 1, 0],
            [1.15, 1, 0],
            [1.15, -0.1, 0],
            [0.1, -0.1, 0],
          ]}
          color="#d5b477"
          lineWidth={1}
          dashed
          dashSize={0.05}
          gapSize={0.035}
        />

        {/* Anchor Points */}
        {anchorPoints.map((point, i) => (
          <mesh key={i} position={point}>
            <boxGeometry args={[0.055, 0.055, 0.035]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.4}
            />
          </mesh>
        ))}

        <Text
          position={[0, -1.75, 0]}
          fontSize={0.075}
          color="#777777"
          letterSpacing={0.15}
        >
          VECTOR CONSTRUCTION
        </Text>

      </group>

      {/* Flat Logo Outline */}
      <group ref={outline} scale={0.001}>

        <Line
          points={outlinePoints}
          color="#e8d1a1"
          lineWidth={2.5}
        />

        <Line
          points={holePoints}
          color="#e8d1a1"
          lineWidth={2.5}
        />

      </group>

      {/* Solid Metallic 3D Logo */}
      <group ref={solidLogo} scale={0.001}>

        <mesh geometry={geometry}>
          <meshStandardMaterial
            color="#d6b478"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>

      </group>

      {/* Final Visiting Card */}
      <group ref={card} scale={0.001}>

        <RoundedBox
          args={[3.6, 2.05, 0.045]}
          radius={0.035}
          smoothness={4}
        >
          <meshStandardMaterial
            color="#151515"
            metalness={0.15}
            roughness={0.55}
          />
        </RoundedBox>

        {/* Raised Metallic Logo */}
        <mesh
          geometry={geometry}
          position={[0, 0.28, 0.025]}
          scale={[0.4, 0.4, 0.08]}
        >
          <meshStandardMaterial
            color="#d6b478"
            metalness={1}
            roughness={0.25}
          />
        </mesh>

        <Text
          position={[0, -0.35, 0.03]}
          fontSize={0.24}
          color="#e4c78f"
          letterSpacing={0.16}
          anchorX="center"
          anchorY="middle"
        >
          PROFILES
        </Text>

        <Text
          position={[0, -0.63, 0.03]}
          fontSize={0.075}
          color="#aaaaaa"
          letterSpacing={0.12}
        >
          DESIGN. PRINT. CREATE.
        </Text>

      </group>

    </group>
  );
}

export default function LogoFormation() {
  const section = useRef();
  const screen = useRef();
  const progress = useRef(0);

  const heading1 = useRef();
  const heading2 = useRef();
  const heading3 = useRef();
  const heading4 = useRef();
  const progressBar = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const headings = [
        heading1.current,
        heading2.current,
        heading3.current,
        heading4.current,
      ];

      gsap.set(headings, {
        opacity: 0,
        y: 25,
      });

      gsap.set(heading1.current, {
        opacity: 1,
        y: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=3500",
          pin: screen.current,
          scrub: 1.2,
        },
      });

      tl.to(
        progress,
        {
          current: 1,
          duration: 10,
          ease: "none",
        },
        0
      );

      tl.to(
        progressBar.current,
        {
          scaleX: 1,
          duration: 10,
          ease: "none",
        },
        0
      );

      tl.to(
        heading1.current,
        { opacity: 0, y: -25, duration: 0.5 },
        1.5
      );

      tl.to(
        heading2.current,
        { opacity: 1, y: 0, duration: 0.5 },
        2
      );

      tl.to(
        heading2.current,
        { opacity: 0, y: -25, duration: 0.5 },
        3.8
      );

      tl.to(
        heading3.current,
        { opacity: 1, y: 0, duration: 0.5 },
        4.3
      );

      tl.to(
        heading3.current,
        { opacity: 0, y: -25, duration: 0.5 },
        7
      );

      tl.to(
        heading4.current,
        { opacity: 1, y: 0, duration: 0.8 },
        7.8
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const headingClass =
    "absolute top-[14%] left-0 z-10 w-full px-5 text-center pointer-events-none";

  return (
    <section ref={section} className="relative">

      <div
        ref={screen}
        className="relative h-[100svh] w-full overflow-hidden bg-[#0b0c0f] text-white"
      >

        {/* Background Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#25262c_0%,#0b0c0f_65%)]" />

        {/* Navbar */}
        <nav className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-6 md:px-14">

          <h2 className="text-xl font-bold tracking-[0.2em]">
            PROFILES.
          </h2>

          <span className="text-[10px] tracking-[0.2em] text-neutral-400 md:text-xs">
            CREATIVE STUDIO
          </span>

        </nav>

        {/* Heading 01 */}
        <div ref={heading1} className={headingClass}>

          <p className="mb-4 text-xs tracking-[0.4em] text-[#d6b478]">
            01 — THE IDEA
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-7xl">
            It starts with a point.
          </h1>

        </div>

        {/* Heading 02 */}
        <div ref={heading2} className={headingClass}>

          <p className="mb-4 text-xs tracking-[0.4em] text-[#d6b478]">
            02 — THE DESIGN
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-7xl">
            Precision meets creativity.
          </h1>

        </div>

        {/* Heading 03 */}
        <div ref={heading3} className={headingClass}>

          <p className="mb-4 text-xs tracking-[0.4em] text-[#d6b478]">
            03 — THE IDENTITY
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-7xl">
            An identity takes shape.
          </h1>

        </div>

        {/* Heading 04 */}
        <div ref={heading4} className={headingClass}>

          <p className="mb-4 text-xs tracking-[0.4em] text-[#d6b478]">
            04 — THE IMPRESSION
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-7xl">
            Designed to be remembered.
          </h1>

        </div>

        {/* 3D Scene */}
        <div className="absolute inset-0 top-[8%]">

          <Canvas
            camera={{
              position: [0, 0, 8],
              fov: 40,
            }}
            dpr={[1, 1.5]}
          >

            <ambientLight intensity={1.2} />

            <directionalLight
              position={[5, 5, 5]}
              intensity={3}
            />

            <directionalLight
              position={[-4, 2, 3]}
              intensity={2}
              color="#d6b478"
            />

            <directionalLight
              position={[0, -3, -4]}
              intensity={2}
            />

            <Environment preset="studio" />

            <LogoScene progress={progress} />

          </Canvas>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 z-20 -translate-x-1/2 text-center">

          <p className="text-[10px] tracking-[0.35em] text-neutral-400">
            SCROLL TO CREATE
          </p>

          <div className="mt-3 animate-bounce text-xl text-[#d6b478]">
            ↓
          </div>

        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/10">

          <div
            ref={progressBar}
            className="h-full w-full origin-left scale-x-0 bg-[#d6b478]"
          />

        </div>

      </div>

    </section>
  );
}
