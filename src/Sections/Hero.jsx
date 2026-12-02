function Hero() {
  return (
    <section className="min-h-[65vh] bg-white px-6 py-20 text-[#E21B23]">

      <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center">

        <div className="max-w-5xl text-center">

          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em]">
            Advertising & Design Studio
          </p>

          <h2 className="text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-[10rem]">
            Ideas,Designed,
            
            <br />
            <span className="text-black">Delivered</span>
          </h2>

          <div className="mt-10 flex flex-col items-center gap-6">

            <p className="max-w-md text-base leading-7 text-[#111111]">
              Brand identity, communication design, packaging and print
              crafted with purpose.
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-4 rounded-3xl">

              <a
                href="#work"
                className=" rounded-full  border border-[#E21B23] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#E21B23] transition-all duration-300 hover:bg-[#E21B23] hover:text-white"
              >
                View Our Work →
              </a>

              <a
                href="#contact"
                className=" rounded-full border border-black px-6 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-black hover:text-white"
              >
                Start a Project →
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero