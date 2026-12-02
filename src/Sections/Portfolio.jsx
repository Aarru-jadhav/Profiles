import { useEffect, useState } from "react"

const projects = [
  {
    id: 1,
    number: "01",
    title: "SARΑFA",
    category: "Packaging Design",
    description:
      "Packaging, print and identity designed to give the brand a distinctive presence on the shelf.",
    image:
      "https://images.unsplash.com/photo-1771255217872-99fe6c876e45?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  },
  {
    id: 2,
    number: "02",
    title: "MARQUBS",
    category: "Brand Identity",
    description:
      "A refined visual identity built around material, detail and the character of Italian marble.",
    image:
      "https://mir-s3-cdn-cf.behance.net/project_modules/max_3840/80c79632639433.568d773039dbd.jpg",
  },
  {
    id: 3,
    number: "03",
    title: "TRUGLASS",
    category: "Brochure Design",
    description:
      "Communication design that turns architectural products and technical information into a clear visual story.",
    image:
      "https://images.unsplash.com/photo-1669292618143-8e0337388811?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  },
  {
    id: 4,
    number: "04",
    title: "NIMBU",
    category: "Label Design",
    description:
      "A fresh and distinctive packaging language created to make the product instantly recognizable.",
    image:
      "https://worldbranddesign.com/wp-content/uploads/2019/10/Neom_Adn_AR_05.jpg",
  },
  {
    id: 5,
    number: "05",
    title: "CRAFTI CORE",
    category: "Brand Communication",
    description:
      "A complete visual communication approach connecting furniture, identity and brand expression.",
    image:
      "https://images.unsplash.com/photo-1669384536597-99ae8c881e65?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  },
]

function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoverIndex, setHoverIndex] = useState(null)

  const activeProject = projects[activeIndex]

  const goTo = (index) => {
    if (index < 0) {
      setActiveIndex(projects.length - 1)
      return
    }

    if (index >= projects.length) {
      setActiveIndex(0)
      return
    }

    setActiveIndex(index)
  }

  const nextProject = () => {
    goTo(activeIndex + 1)
  }

  const previousProject = () => {
    goTo(activeIndex - 1)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        nextProject()
      }

      if (event.key === "ArrowLeft") {
        previousProject()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeIndex])

  return (
    <section
      id="work"
      className="bg-[#F4F3EF] px-5 py-24 md:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* ================= HEADER ================= */}

        <div className="mb-10 flex items-end justify-between border-b border-black/15 pb-5">

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#E21B23]">
              Selected Work
            </p>

            <h2 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-[#111] md:text-6xl">
              Work that speaks.
            </h2>
          </div>

          <div className="hidden items-center gap-2 text-xs tracking-[0.2em] text-black/45 md:flex">
            <span>
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span>/</span>

            <span>
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

        </div>


        {/* ================= CAROUSEL ================= */}

        <div className="overflow-hidden">

          <div className="flex h-[430px] w-full gap-2 md:h-[520px] lg:h-[600px]">

            {projects.map((project, index) => {

              const isActive = index === activeIndex
              const isHovered = index === hoverIndex

              let width = "9%"

              if (isActive) {
                width = "64%"
              } else if (isHovered) {
                width = "14%"
              }

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(index)}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  className="group relative h-full shrink-0 overflow-hidden rounded-[5px] bg-black text-left outline-none transition-[width] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:ring-2 focus-visible:ring-[#E21B23] focus-visible:ring-offset-4"
                  style={{
                    width,
                  }}
                >

                  {/* IMAGE */}

                  <img
                    src={project.image}
                    alt={`${project.title} - ${project.category}`}
                    draggable="false"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out ${
                      isActive
                        ? "scale-100"
                        : "scale-[1.12] group-hover:scale-100"
                    }`}
                  />


                  {/* OVERLAY */}

                  <div
                    className={`absolute inset-0 transition-all duration-700 ${
                      isActive
                        ? "bg-gradient-to-t from-black/75 via-black/10 to-black/5"
                        : "bg-black/50 group-hover:bg-black/25"
                    }`}
                  />


                  {/* NUMBER */}

                  <div
                    className={`absolute left-5 top-5 z-20 text-xs font-medium tracking-[0.2em] text-white transition-opacity duration-500 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {project.number}
                  </div>


                  {/* VERTICAL LABEL */}

                  {!isActive && (
                    <div className="absolute inset-0 z-20 flex items-end justify-center pb-6">

                      <span
                        className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.22em] text-white/90"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      >
                        {project.title}
                      </span>

                    </div>
                  )}


                  {/* ACTIVE PROJECT CONTENT */}

                  <div
                    className={`absolute bottom-0 left-0 right-0 z-20 p-6 md:p-9 transition-all duration-700 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    }`}
                  >

                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.28em] text-white/70">
                      {project.category}
                    </p>

                    <h3 className="text-4xl font-medium tracking-[-0.03em] text-white md:text-6xl">
                      {project.title}
                    </h3>

                  </div>


                  {/* HOVER INDICATOR */}

                  {!isActive && isHovered && (
                    <div className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">

                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E21B23] text-[9px] font-semibold uppercase tracking-wider text-white">
                        View
                      </span>

                    </div>
                  )}

                </button>
              )
            })}

          </div>

        </div>


        {/* ================= PROJECT INFORMATION ================= */}

        <div
          key={activeProject.id}
          className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
        >

          <div className="max-w-3xl">

            <div className="mb-3 flex items-center gap-3">

              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#E21B23]">
                {activeProject.number}
              </span>

              <span className="h-px w-8 bg-black/20" />

              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-black/45">
                {activeProject.category}
              </span>

            </div>

            <p className="text-base leading-7 text-black/60 md:text-lg md:leading-8">
              <span className="font-medium text-[#111]">
                {activeProject.title}
              </span>{" "}
              — {activeProject.description}
            </p>

          </div>


          {/* VIEW PROJECT */}

          <a
            href="#contact"
            className="group flex w-fit items-center gap-4 border-b border-black/30 pb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#111] transition-all duration-300 hover:border-[#E21B23] hover:text-[#E21B23]"
          >
            View Project

            <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

        </div>


        {/* ================= BOTTOM CONTROLS ================= */}

        <div className="mt-12 flex items-center justify-between border-t border-black/15 pt-5">

          {/* PROGRESS */}

          <div className="flex items-center gap-3">

            <span className="text-[11px] font-medium">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div className="h-[1px] w-28 overflow-hidden bg-black/15 md:w-60">

              <div
                className="h-full bg-[#E21B23] transition-all duration-700"
                style={{
                  width: `${
                    ((activeIndex + 1) / projects.length) * 100
                  }%`,
                }}
              />

            </div>

            <span className="text-[11px] text-black/35">
              {String(projects.length).padStart(2, "0")}
            </span>

          </div>


          {/* ARROWS */}

          <div className="flex gap-2">

            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 text-lg transition-all duration-300 hover:border-[#E21B23] hover:bg-[#E21B23] hover:text-white"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextProject}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 text-lg transition-all duration-300 hover:border-[#E21B23] hover:bg-[#E21B23] hover:text-white"
            >
              →
            </button>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Portfolio