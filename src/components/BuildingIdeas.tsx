export default function BuildingIdeas() {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-12 md:py-20 px-6 md:px-12 lg:px-20">
      {/* Top-Left Ambient Blue Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        {/* Main Headings */}
        <div className="space-y-1">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-indigo-400">
            Building Ideas.
          </h2>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            Growing Skills.
          </h2>
        </div>

        {/* Paragraph Description */}
        <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
          I create meaningful digital experiences by combining creativity,
          design thinking, technology, and cyber security principles. Every
          project is an opportunity to learn, improve my skills, and transform
          ideas into modern, user-centered solutions that are not only visually
          engaging but also secure, reliable, and impactful.
        </p>
      </div>
    </section>
  );
}
