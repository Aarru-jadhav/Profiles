import React from "react";

import CreativeBox from "./Components/CreativeBox";
import PortfolioWheel from "./Components/PortfolioWheel";
import About from "./Components/About";

export default function App() {
  return (
    <main className="relative w-full bg-white">

      {/* 01 — HERO */}

      <div className="sticky top-0 z-0">
        <CreativeBox />
      </div>

      {/* 02 — PORTFOLIO */}

      <div className="relative z-20 -mt-[100svh] pointer-events-none">
        <PortfolioWheel />
      </div>

      {/* 03 — ABOUT US */}

      <About />

    </main>
  );
}