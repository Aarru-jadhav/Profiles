function ServicesMarquee() {
  const services = [
    "BRANDING",
    "DESIGNING",
    "PACKAGING",
    "PRINT PRODUCTION",
  ];

  return (
    <section className="overflow-hidden border-y border-black  py-6">
      <div className="flex w-max animate-marquee">
        
        {/* First set */}
        <div className="flex items-center whitespace-nowrap">
          {services.map((service, index) => (
            <div key={index} className="flex items-center">
              
              <span className="px-8 text-3xl font-semibold uppercase tracking-tight text-red-500 md:text-5xl">
                {service}
              </span>

              <span className="text-3xl text-red-500 md:text-5xl">
                ✦
              </span>

            </div>
          ))}
        </div>

        {/* Duplicate set for seamless infinite loop */}
        <div className="flex items-center whitespace-nowrap">
          {services.map((service, index) => (
            <div key={`duplicate-${index}`} className="flex items-center">
              
              <span className="px-8 text-3xl font-semibold uppercase tracking-tight text-red-500 md:text-5xl">
                {service}
              </span>

              <span className="text-3xl text-white md:text-5xl">
                ✦
              </span>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServicesMarquee;