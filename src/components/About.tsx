import Link from 'next/link';

export default function About() {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white py-16 md:py-24 px-6 md:px-12 lg:px-20">
      {/* Blue Glow Effect & Giant Background Typography */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-2/3 lg:w-1/2 pointer-events-none flex items-center justify-end overflow-hidden">
        {/* Radial Blue Glow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] bg-blue-600/40 rounded-full blur-[100px] md:blur-[140px]" />
        
        {/* Giant Watermark Text */}
        <span className="relative z-0 text-[8rem] sm:text-[12rem] md:text-[14rem] lg:text-[18rem] font-extrabold tracking-tighter leading-none text-blue-500/10 select-none pr-4 md:pr-0">
          ABOUT
        </span>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Text Block */}
        <div className="md:col-span-8 lg:col-span-7 space-y-6">
          <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed">
            <span className="text-indigo-400 font-bold text-xl sm:text-2xl">Hi, </span>
            I&apos;m Thamoj, an Information Technology undergraduate at SLTC Research University with a strong interest in Cyber Security. I am passionate about learning network security, ethical hacking, and protecting digital systems.{' '}
            <strong className="text-white font-semibold">
              My goal is to build a successful career as a Cyber Security professional while continuously improving my technical skills.
            </strong>
          </p>

          {/* Action Button */}
          <div className="pt-2">
            <a
              href="/resume.pdf"
              download
              className="inline-block px-7 py-3 rounded-full border border-indigo-500/40 bg-slate-900/60 text-indigo-300 font-medium text-sm sm:text-base hover:border-indigo-400 hover:text-white hover:bg-indigo-950/40 transition-all duration-300 shadow-md shadow-indigo-950/20"
            >
              Download Resume
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}