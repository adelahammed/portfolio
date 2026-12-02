import {
  HiOutlineUser,
  HiOutlineSparkles,
  HiOutlineBriefcase,
  HiOutlineCheckCircle,
  HiOutlineAcademicCap,
  HiOutlineCode,
} from "react-icons/hi";
import { FaCode } from "react-icons/fa";

const AboutMe = () => {
  const coreCompetencies = [
    "React.js & Next.js",
    "Node.js, Express & MongoDB",
    "JavaScript & TypeScript",
    "Webflow, WordPress & Shopify",
    "Tailwind CSS & Responsive UI",
    "Client Communication & Mentoring",
  ];

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#008efb]/10 border border-[#008efb]/30 text-[#008efb] text-xs font-semibold uppercase tracking-wider">
          <HiOutlineUser className="text-[#008efb] text-sm" />
          <span>About Me</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Who I <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008efb] to-[#b16cea]">Am</span>
        </h2>

        <p className="text-base sm:text-lg text-gray-400">
          Four+ years of full-stack web engineering, agency collaboration, Webflow instruction, and global client delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Minimal Code-Inspired Design */}
        <div className="lg:col-span-5 relative">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#008efb]/20 to-[#b16cea]/20 rounded-2xl blur-xl -z-10 animate-pulse-glow"></div>

          {/* Code Window */}
          <div className="relative bg-[#0b0f19] rounded-2xl border border-gray-800 shadow-2xl shadow-black/80 overflow-hidden text-left animate-float">
            {/* Terminal Window Header */}
            <div className="bg-[#101626] px-4 py-3 flex items-center justify-between border-b border-gray-800/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <FaCode className="text-[#008efb]" />
                <span>AdelProfile.ts</span>
              </div>
              <div className="w-8"></div>
            </div>

            {/* Code Content */}
            <div className="p-5 font-mono text-xs sm:text-sm text-gray-300 leading-relaxed overflow-x-auto">
              <p>
                <span className="text-[#b16cea]">interface</span>{" "}
                <span className="text-yellow-400">Developer</span> &#123;
              </p>
              <p className="pl-4 text-gray-400">
                name: <span className="text-blue-300">string</span>;
              </p>
              <p className="pl-4 text-gray-400">
                role: <span className="text-blue-300">string</span>;
              </p>
              <p className="pl-4 text-gray-400">
                experience: <span className="text-blue-300">string</span>;
              </p>
              <p className="pl-4 text-gray-400">
                organizations: <span className="text-blue-300">string[]</span>;
              </p>
              <p>&#125;</p>
              <br />
              <p>
                <span className="text-[#b16cea]">const</span>{" "}
                <span className="text-[#008efb]">adel</span>:{" "}
                <span className="text-yellow-400">Developer</span> = &#123;
              </p>
              <p className="pl-4">
                <span className="text-gray-400">name:</span>{" "}
                <span className="text-emerald-400">"Adel Uddin Ahammed"</span>,
              </p>
              <p className="pl-4">
                <span className="text-gray-400">role:</span>{" "}
                <span className="text-emerald-400">"Full-Stack Web Developer"</span>,
              </p>
              <p className="pl-4">
                <span className="text-gray-400">experience:</span>{" "}
                <span className="text-emerald-400">"4+ Years"</span>,
              </p>
              <p className="pl-4">
                <span className="text-gray-400">organizations:</span> [
              </p>
              <p className="pl-8 text-cyan-300">
                "Wickedweb", "Shikhbe Shobai",
              </p>
              <p className="pl-8 text-cyan-300">
                "MyAlice", "WealCoder"
              </p>
              <p className="pl-4">],</p>
              <p className="pl-4">
                <span className="text-gray-400">stack:</span> [
              </p>
              <p className="pl-8 text-yellow-300">
                "React", "Next.js", "Node.js", "MongoDB", "Webflow"
              </p>
              <p className="pl-4">],</p>
              <p className="pl-4">
                <span className="text-gray-400">openForHire:</span>{" "}
                <span className="text-[#008efb]">true</span>
              </p>
              <p>&#125;;</p>

              {/* Animated Terminal Status Line */}
              <div className="mt-4 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-emerald-400 font-semibold">Compiled Successfully</span>
                </div>
                <span className="text-gray-500 font-mono">UTF-8</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Banner below code */}
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-[#0b0f19] rounded-xl border border-gray-800">
              <span className="block text-xl font-black text-[#008efb]">4+</span>
              <span className="text-[11px] text-gray-400 font-medium">Years Exp</span>
            </div>
            <div className="p-3 bg-[#0b0f19] rounded-xl border border-gray-800">
              <span className="block text-xl font-black text-[#b16cea]">190+</span>
              <span className="text-[11px] text-gray-400 font-medium">Projects Delivered</span>
            </div>
            <div className="p-3 bg-[#0b0f19] rounded-xl border border-gray-800">
              <span className="block text-xl font-black text-emerald-400">100%</span>
              <span className="text-[11px] text-gray-400 font-medium">Job Success</span>
            </div>
          </div>
        </div>

        {/* Right Column: Bio Narrative & Work Highlights */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-gray-300 leading-relaxed text-base sm:text-lg">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              Building scalable full-stack web applications and high-converting digital experiences.
            </h3>
            <p>
              My name is <strong className="text-white">Adel Uddin Ahammed</strong>, and I am a{" "}
              <strong className="text-white">Full-Stack Web Developer</strong> with{" "}
              <strong className="text-white">4+ years of hands-on experience</strong> delivering production websites and web applications. I work across{" "}
              <span className="text-white font-medium">React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, Tailwind CSS, Webflow, and WordPress</span>.
            </p>
            <p className="text-sm sm:text-base text-gray-400">
              Across remote and on-site roles at <strong className="text-gray-200">Wickedweb</strong>, <strong className="text-gray-200">MyAlice</strong>, and <strong className="text-gray-200">WealCoder</strong>, as well as teaching two Webflow batches as an instructor at <strong className="text-gray-200">Shikhbe Shobai</strong>, I have collaborated closely with teams and international clients to ship clean code, optimize live websites, and deliver over 190 successful projects worldwide.
            </p>
          </div>

          {/* Professional Highlights (Agency & Instruction) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 rounded-xl bg-[#0b0f19] border border-gray-800 hover:border-[#008efb]/50 shadow-md transition-all group flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#008efb]/15 text-[#008efb] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                <HiOutlineCode />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Agency &amp; Remote Engineering</h4>
                <p className="text-xs text-gray-400 mt-1 leading-normal">
                  Built and maintained production Webflow, WordPress, Shopify, and MERN applications for teams at <strong className="text-gray-200">Wickedweb</strong>, <strong className="text-gray-200">MyAlice</strong>, and <strong className="text-gray-200">WealCoder</strong>.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0b0f19] border border-gray-800 hover:border-[#b16cea]/50 shadow-md transition-all group flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#b16cea]/15 text-[#b16cea] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                <HiOutlineAcademicCap />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Webflow Instructor &amp; Global Delivery</h4>
                <p className="text-xs text-gray-400 mt-1 leading-normal">
                  Mentored two student cohorts at <strong className="text-gray-200">Shikhbe Shobai</strong> while delivering 190+ client orders and contracts with a 4.9★–100% track record.
                </p>
              </div>
            </div>
          </div>

          {/* Core Competencies Checklist */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <HiOutlineSparkles className="text-[#008efb]" /> Core Competencies
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {coreCompetencies.map((comp) => (
                <div
                  key={comp}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0e1424] border border-gray-800 text-xs text-gray-300 font-medium"
                >
                  <HiOutlineCheckCircle className="text-[#008efb] shrink-0 text-sm" />
                  <span className="truncate">{comp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#008efb] to-[#b16cea] hover:opacity-95 text-white px-6 py-3 rounded-xl font-bold shadow-md shadow-[#008efb]/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <HiOutlineBriefcase className="text-lg" />
              <span>Hire Me for Projects</span>
            </a>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 bg-[#101626] text-gray-200 border border-gray-800 hover:border-[#008efb]/50 hover:text-white px-6 py-3 rounded-xl font-semibold shadow-xs transition-all duration-300"
            >
              <span>View My Experience</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
