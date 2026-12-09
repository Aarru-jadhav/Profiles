import React from "react";

import CreativeBox from "./Components/CreativeBox";
import PortfolioWheel from "./Components/PortfolioWheel";
import About from "./Components/About";
import Services from "./Components/Services";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <main className="relative w-full bg-white">

      {/* HERO */}

      <div className="sticky top-0 z-0">
        <CreativeBox />
      </div>

      {/* PORTFOLIO */}

      <div className="relative z-20 -mt-[100svh] pointer-events-none">
        <PortfolioWheel />
      </div>

      {/* ABOUT */}

      <div className="relative z-30 bg-white">
        <About />
      </div>

      {/* SERVICES */}

      <div className="relative z-40 bg-white">
        <Services />
      </div>

      {/* FOOTER OVERLAP */}

      <div className="relative z-50 -mt-[100svh] bg-white rounded-t-[28px]">
        <Footer />
      </div>

    </main>
  );
}