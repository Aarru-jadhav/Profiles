import { useEffect, useState } from "react"

function Navbar() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
  }, [darkMode])

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-white/90 backdrop-blur-md ">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <a href="/" className="flex items-center">
          <img
            src="/images/logo/profiles-logo.svg"
            alt="Profiles"
            className="h-10 w-auto"
          />
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          <a
            href="#work"
            className="text-sm font-medium transition-colors hover:text-[#E21B23]"
          >
            Work
          </a>

          <a
            href="#services"
            className="text-sm font-medium transition-colors hover:text-[#E21B23]"
          >
            Services
          </a>

          <a
            href="#about"
            className="text-sm font-medium transition-colors hover:text-[#E21B23]"
          >
            About
          </a>

          <a
            href="#contact"
            className="text-sm font-medium transition-colors hover:text-[#E21B23]"
          >
            Contact
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-lg transition-all hover:border-[#E21B23] hover:text-[#E21B23] dark:border-white/20"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden rounded-full bg-[#E21B23] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 sm:block"
          >
            Start a Project
          </a>

        </div>
      </div>
    </nav>
  )
}

export default Navbar