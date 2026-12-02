
import React, { useRef, useLayoutEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Text, RoundedBox, ContactShadows } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

function Paper({ progress }) {
  const group = useRef();
  const left = useRef();
  const right = useRef();
  const branding = useRef();

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f5f0e8",
        roughness: 0.65,
        metalness: 0.05,
        side: THREE.DoubleSide,
      }),
    []
  );

  useLayoutEffect(() => {
    const animation = gsap.timeline({
      paused: true,
      defaults: { ease: "none" },
    });

    animation
      .fromTo(
        group.current.rotation,
        { x: 0.3, y: -0.8, z: -0.2 },
        { x: 0.05, y: 0, z: 0, duration: 1 },
        0
      )
      .fromTo(
        left.current.rotation,
        { y: -2.4 },
        { y: 0, duration: 1.5 },
        0.3
      )
      .fromTo(
        right.current.rotation,
        { y: 2.4 },
        { y: 0, duration: 1.5 },
        0.3
      )
      .fromTo(
        branding.current.scale,
        { x: 0.001, y: 0.001, z: 0.001 },
        { x: 1, y: 1, z: 1, duration: 0.6 },
        1.9
      )
      .to(
        material.color,
        {
          r: 0.035,
          g: 0.045,
          b: 0.065,
          duration: 0.7,
        },
        1.8
      )
      .to(
        group.current.scale,
        { x: 0.85, y: 0.72, z: 0.85, duration: 0.7 },
        2
      )
      .to(
        group.current.rotation,
        {
          x: 0.2,
          y: Math.PI * 2 - 0.25,
          z: -0.08,
          duration: 1.5,
        },
        2.7
      );

    const update = gsap.ticker.add(() => {
      animation.progress(progress.current);
    });

    return () => {
      gsap.ticker.remove(update);
      animation.kill();
    };
  }, [material, progress]);

  return (
    <group ref={group}>
      {/* Centre Paper */}
      <RoundedBox
        args={[1.6, 2.4, 0.025]}
        radius={0.008}
      >
        <primitive object={material} attach="material" />
      </RoundedBox>

      {/* Left Fold */}
      <group ref={left} position={[-0.8, 0, 0]}>
        <RoundedBox
          args={[0.9, 2.4, 0.025]}
          position={[-0.45, 0, 0]}
          radius={0.008}
        >
          <primitive object={material} attach="material" />
        </RoundedBox>
      </group>

      {/* Right Fold */}
      <group ref={right} position={[0.8, 0, 0]}>
        <RoundedBox
          args={[0.9, 2.4, 0.025]}
          position={[0.45, 0, 0]}
          radius={0.008}
        >
          <primitive object={material} attach="material" />
        </RoundedBox>
      </group>

      {/* Visiting Card Branding */}
      <group ref={branding} position={[0, 0, 0.04]}>
        <Text
          position={[0, 0.25, 0]}
          fontSize={0.65}
          color="#d9b778"
          anchorX="center"
          anchorY="middle"
        >
          P
        </Text>

        <Text
          position={[0, -0.3, 0]}
          fontSize={0.24}
          letterSpacing={0.12}
          color="#ffffff"
          anchorX="center"
        >
          PROFILES
        </Text>

        <Text
          position={[0, -0.6, 0]}
          fontSize={0.075}
          letterSpacing={0.08}
          color="#d9b778"
          anchorX="center"
        >
          DESIGN • PRINT • CREATE
        </Text>
      </group>
    </group>
  );
}

export default function PaperTransformation() {
  const section = useRef();
  const screen = useRef();
  const progress = useRef(0);
  const heading = useRef();
  const finalHeading = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=3000",
          pin: screen.current,
          scrub: 1,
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
        heading.current,
        {
          opacity: 0,
          y: -40,
          duration: 2,
        },
        1
      );

      tl.fromTo(
        finalHeading.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 2 },
        8
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative">
      <div
        ref={screen}
        className="relative h-[100svh] w-full overflow-hidden bg-[#eeeae3]"
      >
        {/* Navbar */}
        <nav className="absolute top-0 left-0 z-20 flex w-full items-center justify-between px-6 py-6 md:px-14">
          <h2 className="text-xl font-bold tracking-[0.2em] text-black">
            PROFILES.
          </h2>

          <span className="text-xs tracking-widest text-black">
            CREATIVE STUDIO
          </span>
        </nav>

        {/* Initial Heading */}
        <div
          ref={heading}
          className="pointer-events-none absolute top-[15%] left-0 z-10 w-full px-5 text-center"
        >
          <p className="mb-3 text-xs tracking-[0.4em] text-neutral-500">
            EVERY GREAT DESIGN
          </p>

          <h1 className="text-4xl font-medium tracking-tight text-black md:text-7xl">
            Begins with an idea.
          </h1>
        </div>

        {/* 3D Canvas */}
        <div className="absolute inset-0">
          <Canvas
            camera={{
              position: [0, 0, 7],
              fov: 42,
            }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={1.5} />

            <directionalLight
              position={[4, 5, 6]}
              intensity={3}
            />

            <directionalLight
              position={[-4, 2, -3]}
              intensity={1.5}
            />

            <Paper progress={progress} />

            <ContactShadows
              position={[0, -1.8, 0]}
              opacity={0.35}
              scale={10}
              blur={3}
              far={5}
            />
          </Canvas>
        </div>

        {/* Final Heading */}
        <div
          ref={finalHeading}
          className="pointer-events-none absolute bottom-[10%] left-0 z-10 w-full px-5 text-center opacity-0"
        >
          <p className="mb-3 text-xs tracking-[0.4em] text-neutral-500">
            FROM IMAGINATION TO IMPRESSION
          </p>

          <h2 className="text-3xl font-medium text-black md:text-6xl">
            Ideas Made Tangible.
          </h2>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-center text-black">
          <p className="text-[10px] tracking-[0.3em]">
            SCROLL TO EXPLORE
          </p>

          <div className="mt-2 animate-bounce text-xl">
            ↓
          </div>
        </div>
      </div>
    </section>
  );
}
