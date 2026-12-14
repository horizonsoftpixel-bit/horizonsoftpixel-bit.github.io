export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#121316] border-b border-zinc-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
            About Us
          </h2>
          <p className="text-sm font-medium text-[#e5a93b]">
            Independent Gaming & Software Studio
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base text-zinc-300 leading-relaxed">
          <p>
            Horizon Soft Pixel is an independent gaming and software development studio focused on building approachable games and well-crafted digital products.
          </p>
          <p>
            Our work combines thoughtful visual direction with dependable software engineering. In games, we prioritize readable level design, responsive controls, and family-friendly pacing—starting with our upcoming 2D platformer, Chicken Buddy. In software, we build focused tools and web applications designed to stay fast, clear, and practical.
          </p>
        </div>
      </div>
    </section>
  );
}
