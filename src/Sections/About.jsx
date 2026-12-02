function About() {
  return (
    <section
      id="about"
      className="bg-[#F4F3EF] px-6 py-28 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Label */}
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.3em] text-[#E21B23]">
          Who We Are
        </p>

        {/* Main Statement */}
        <h2 className="max-w-6xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] text-[#111111] md:text-7xl lg:text-[6.5rem]">

          For over three decades, we've been turning ideas into the
          <span className="text-black/35"> visual language </span>
          people remember.

        </h2>

        {/* Description */}
        <div className="mt-16 grid max-w-5xl gap-10 md:grid-cols-2">

          <p className="text-base leading-7 text-black/65 md:text-lg">
            Since 1994, Profiles has been creating meaningful visual
            communication for brands across industries.
          </p>

          <p className="text-base leading-7 text-black/65 md:text-lg">
            From branding and communication design to packaging,
            advertising and print production, we bring ideas to life
            with clarity, creativity and purpose.
          </p>

        </div>

        {/* Stats */}
        <div className="mt-24 grid border-t border-black/15 md:grid-cols-4">

          {/* Stat 1 */}
          <div className="border-b border-black/15 py-8 md:border-b-0 md:border-r md:pr-8">
            <div className="text-6xl font-medium tracking-tight md:text-7xl">
              30<span className="text-[#E21B23]">+</span>
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-black/55">
              Years of Experience
            </p>
          </div>

          {/* Stat 2 */}
          <div className="border-b border-black/15 py-8 md:border-b-0 md:border-r md:px-8">
            <div className="text-6xl font-medium tracking-tight md:text-7xl">
              1994
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-black/55">
              Established
            </p>
          </div>

          {/* Stat 3 */}
          <div className="border-b border-black/15 py-8 md:border-b-0 md:border-r md:px-8">
            <div className="text-5xl font-medium tracking-tight md:text-6xl">
              REGIONAL
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-black/55">
              & National Clients
            </p>
          </div>

          {/* Stat 4 */}
          <div className="py-8 md:pl-8">
            <div className="text-6xl font-medium tracking-tight md:text-7xl">
              4<span className="text-[#E21B23]">+</span>
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-black/55">
              Creative Disciplines
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About