import {
  HiOutlineAcademicCap,
  HiOutlineCalendar,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import jnuLogo from "../assets/logos/jnu.png";
import nuLogo from "../assets/logos/nu.svg";

const educationHistory = [
  {
    degree: "M.Sc. in Computer Science and Engineering (Professional)",
    university: "Jagannath University",
    logo: jnuLogo,
    logoBg: "bg-white",
    period: "2024 – 2025",
    status: "Passed",
  },
  {
    degree: "B.Sc. in Computer Science and Engineering",
    university: "National University",
    logo: nuLogo,
    logoBg: "bg-white",
    period: "2017 – 2020",
    status: "Passed",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[280px] bg-[#008efb]/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#008efb]/10 border border-[#008efb]/30 text-[#008efb] text-xs font-semibold uppercase tracking-wider">
          <HiOutlineAcademicCap className="text-[#008efb] text-sm" />
          <span>Academic Background</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008efb] to-[#b16cea]">
            Education
          </span>
        </h2>

        <p className="text-base sm:text-lg text-gray-400">
          Academic degrees in Computer Science &amp; Engineering building my computer science foundations.
        </p>
      </div>

      {/* Education Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {educationHistory.map((edu) => (
          <div
            key={edu.degree}
            className="group relative bg-[#0b0f19]/90 backdrop-blur-sm border border-gray-800/80 hover:border-[#008efb]/50 rounded-2xl p-6 sm:p-7 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5 overflow-hidden"
          >
            <div className="space-y-4">
              {/* Period & Status */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 bg-[#101626] border border-gray-800 px-3 py-1 rounded-full">
                  <HiOutlineCalendar className="text-[#008efb]" />
                  {edu.period}
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <HiOutlineBadgeCheck className="text-sm" />
                  {edu.status}
                </span>
              </div>

              {/* Degree Title */}
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#008efb] transition-colors leading-snug">
                {edu.degree}
              </h3>

              {/* University Logo Thumbnail Before University Name */}
              <div className="flex items-center gap-3 pt-1">
                <div
                  className={`w-11 h-11 rounded-xl p-1.5 flex items-center justify-center border border-gray-700/80 shadow-sm shrink-0 overflow-hidden ${edu.logoBg}`}
                >
                  <img
                    src={edu.logo}
                    alt={`${edu.university} logo`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-sm sm:text-base font-bold text-gray-200">
                  {edu.university}
                </span>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#008efb] to-[#b16cea] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
