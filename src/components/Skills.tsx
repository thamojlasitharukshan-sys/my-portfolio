export default function Skills() {
  const highlights = [
    "Creative & Innovative Thinking",
    "Clean & Modern Designs",
    "User-Centered Approach",
    "Attention to Detail",
    "Fast Learner & Adaptable",
    "Quality-Focused Results",
  ];

  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-16 md:py-24 px-6 md:px-12 lg:px-20">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Side: Bold Title Statement */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.1]">
            <span className="text-indigo-400 block">&quot;WHY I</span>
            <span className="text-indigo-400 block">THINK</span>
            <span className="text-white block my-1">YOU</span>
            <span className="text-indigo-400 block">SHOULD</span>
            <span className="text-white block">HIRE ME&quot;</span>
          </h2>
        </div>

        {/* Right Side: Bio Paragraph & Bullet Highlights */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            <strong className="text-white font-bold">&quot;I am </strong>
            passionate about creating modern, user-focused digital experiences
            through Graphic Design, Photography, and UI/UX Design. I combine
            creativity with problem-solving to deliver high-quality work that is
            both visually appealing and functional. I am always eager to learn
            new technologies, improve my skills, and turn ideas into impactful
            results.&quot;
          </p>

          {/* Bulleted List */}
          <ul className="space-y-3 pt-2">
            {highlights.map((item, index) => (
              <li
                key={index}
                className="flex items-center space-x-3 text-slate-200 text-sm sm:text-base font-medium"
              >
                {/* Checkmark Icon */}
                <svg
                  className="w-5 h-5 text-indigo-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
