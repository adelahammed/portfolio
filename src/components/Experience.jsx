import {
  HiOutlineBriefcase,
  HiOutlineCalendar,
  HiOutlineCheckCircle,
  HiExternalLink,
  HiOutlineGlobeAlt,
} from "react-icons/hi";
import { SiUpwork } from "react-icons/si";

const workExperiences = [
  {
    role: "Web Developer (Remote)",
    company: "Wickedweb",
    logo: "/Wicked-web-logo.png",
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    period: "Mar 2025 – Jul 2026",
    type: "Remote",
    responsibilities: [
      "Design and develop responsive websites using Webflow.",
      "Manage ongoing website maintenance, updates, and optimization.",
      "Collaborate with developers on Shopify projects and provide development assistance.",
      "Support WordPress projects through development assistance and technical collaboration.",
      "Communicate with clients, understand their requirements, and provide project updates.",
    ],
    tags: ["Webflow", "Shopify", "WordPress", "Client Communication"],
  },
  {
    role: "Webflow Instructor",
    company: "Shikhbe Shobai",
    logo: "/shikhbe-shobai.png",
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    period: "Jul 2024 – May 2025",
    type: "Instructor",
    responsibilities: [
      "Conducted Webflow courses for two batches, teaching students how to design and develop responsive websites.",
    ],
    tags: ["Webflow", "Responsive Design", "Mentorship"],
  },
  {
    role: "Web Developer (Remote)",
    company: "MyAlice",
    logo: "/Myalice.png",
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    period: "Feb 2023 – May 2023",
    type: "Remote",
    responsibilities: ["Maintain and update company website."],
    tags: ["Web Development", "Website Maintenance"],
  },
  {
    role: "Webflow Developer (On-site)",
    company: "WealCoder",
    logo: "/wealcoder.jpeg",
    logoBg: "bg-white p-1",
    imgClass: "w-full h-full object-contain",
    period: "Feb 2022 – Jan 2023",
    type: "On-site",
    responsibilities: [
      "Created Webflow templates and delivered customized websites to clients.",
    ],
    tags: ["Webflow", "Templates", "Custom Websites"],
  },
];

const marketplaceExperiences = [
  {
    role: "Full-Stack Developer",
    marketplace: "Upwork",
    icon: SiUpwork,
    logoImg: null,
    accentColor: "#14a800",
    badgeClass: "bg-[#14a800]/15 text-[#14a800] border-[#14a800]/30",
    period: "2017 – Present",
    metrics: "40+ jobs completed • 100% Job Success",
    url: "https://www.upwork.com/freelancers/~017a87567afb6e8f42",
    buttonLabel: "View Upwork Profile",
    summary:
      "Delivering end-to-end full-stack web applications, responsive Webflow builds, and custom WordPress solutions for international clients with a 100% Job Success score.",
  },
  {
    role: "Full-Stack Developer",
    marketplace: "Fiverr",
    icon: null,
    logoImg: "/Fiverr.jpeg",
    accentColor: "#1dbf73",
    badgeClass: "bg-[#1dbf73]/15 text-[#1dbf73] border-[#1dbf73]/30",
    period: "2020 – Present",
    metrics: "Level 2 Seller • 4.9 Rating • 150+ Orders completed",
    url: "https://www.fiverr.com/adel_250",
    buttonLabel: "View Fiverr Profile",
    summary:
      "Completed 150+ client orders across React, Webflow, and WordPress development, maintaining a 4.9-star average rating and repeat international clientele.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative"
    >
      {/* Background Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#008efb]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#b16cea]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#008efb]/10 border border-[#008efb]/30 text-[#008efb] text-xs font-semibold uppercase tracking-wider">
          <HiOutlineBriefcase className="text-[#008efb] text-sm" />
          <span>Career Journey</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Work &amp; Marketplace{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008efb] to-[#b16cea]">
            Experience
          </span>
        </h2>

        <p className="text-base sm:text-lg text-gray-400">
          Four+ years of agency engineering, Webflow instruction, and global
          freelance marketplace delivery.
        </p>
      </div>

      {/* Part 1: Work Experience */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#008efb]/15 border border-[#008efb]/30 text-[#008efb] flex items-center justify-center text-xl">
            <HiOutlineBriefcase />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Work Experience
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Full-time, remote, and instructional roles across agencies &amp;
              tech teams
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {workExperiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="group relative bg-[#0b0f19]/90 backdrop-blur-sm border border-gray-800/80 hover:border-[#008efb]/50 rounded-2xl p-6 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#008efb]/10 text-[#008efb] border border-[#008efb]/30">
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-gray-400 font-medium">
                        <HiOutlineCalendar className="text-[#008efb]" />
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#008efb] transition-colors">
                      {exp.role}
                    </h4>

                    {/* Company Logo Thumbnail Before Company Name */}
                    <div className="flex items-center gap-3.5 pt-1">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center border border-gray-700/80 shadow-sm shrink-0 overflow-hidden ${exp.logoBg}`}
                      >
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          loading="lazy"
                          className={exp.imgClass}
                        />
                      </div>
                      <span className="text-base sm:text-lg font-bold text-gray-100">
                        {exp.company}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 mb-5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed"
                    >
                      <HiOutlineCheckCircle className="text-[#008efb] text-base shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-gray-800/80 flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#101626] text-gray-300 border border-gray-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#008efb] to-[#b16cea] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Freelance Marketplace Experience */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#b16cea]/15 border border-[#b16cea]/30 text-[#b16cea] flex items-center justify-center text-xl">
            <HiOutlineGlobeAlt />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Freelance Marketplace Experience
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Verified client success across leading global freelance platforms
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {marketplaceExperiences.map((mkt) => {
            const LogoIcon = mkt.icon;
            return (
              <div
                key={mkt.marketplace}
                className="group relative bg-[#0b0f19]/90 backdrop-blur-sm border border-gray-800/80 hover:border-[#008efb]/50 rounded-2xl p-6 sm:p-7 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
              >
                <div className="space-y-4">
                  {/* Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${mkt.badgeClass}`}
                    >
                      {mkt.metrics}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-gray-400 font-medium">
                      <HiOutlineCalendar className="text-[#008efb]" />
                      {mkt.period}
                    </span>
                  </div>

                  {/* Role */}
                  <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#008efb] transition-colors">
                    {mkt.role}
                  </h4>

                  {/* Marketplace Logo Thumbnail Before Marketplace Name */}
                  <div className="flex items-center gap-3.5">
                    {mkt.logoImg ? (
                      <div className="w-14 h-14 rounded-xl overflow-hidden border border-gray-700/80 bg-white shrink-0 shadow-sm">
                        <img
                          src={mkt.logoImg}
                          alt={`${mkt.marketplace} logo`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center border border-gray-700/80 bg-[#101626] shrink-0 shadow-sm"
                        style={{ color: mkt.accentColor }}
                      >
                        <LogoIcon className="text-3xl" />
                      </div>
                    )}
                    <span className="text-lg sm:text-xl font-extrabold text-white">
                      {mkt.marketplace}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {mkt.summary}
                  </p>
                </div>

                {/* Profile Button */}
                <div className="mt-5 pt-4 border-t border-gray-800/80">
                  <a
                    href={mkt.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#008efb] to-[#b16cea] hover:opacity-95 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-[#008efb]/20 transition-all cursor-pointer"
                  >
                    <span>{mkt.buttonLabel}</span>
                    <HiExternalLink className="text-base shrink-0" />
                  </a>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#008efb] to-[#b16cea] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
