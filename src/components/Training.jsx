import {
  HiOutlineBadgeCheck,
  HiOutlineCalendar,
  HiOutlineClock,
} from "react-icons/hi";
import bccLogo from "../assets/logos/bcc.svg";

const trainings = [
  {
    title: "AI-Driven Full Stack Web Engineering",
    organization: "Programming Hero",
    logo: "/Programming hero.jpeg",
    logoBg: "bg-[#111726]",
    imgClass: "w-full h-full object-cover",
    year: "2026",
    duration: "6 Months",
    description:
      "Comprehensive training in modern full-stack web development using React, Next.js, Node.js, Express.js, MongoDB, TypeScript, and REST API integration.",
  },
  {
    title: "Advanced SEO Live Course (Search Engine Optimization)",
    organization: "Eshikhon",
    logo: "/Eshikhon.jpeg",
    logoBg: "bg-white p-1",
    imgClass: "w-full h-full object-contain",
    year: "2024",
    duration: "4 Months",
    description:
      "Practical training in technical, on-page, off-page, and local SEO, including keyword research, competitor analysis, SEO auditing, and backlink building.",
  },
  {
    title: "English Skill Development Program",
    organization: "Saifur's",
    logo: "/saifurs.jpeg",
    logoBg: "bg-white",
    imgClass: "w-full h-full object-cover",
    year: "2024",
    duration: "3 Months",
    description:
      "Training in English grammar, tenses, and basic language skills to improve written and verbal communication.",
  },
  {
    title: "Full Stack Web Development",
    organization: "Shikhbe Shobai",
    logo: "/shikhbe-shobai.png",
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    year: "2022",
    duration: "6 Months",
    description:
      "Training in website development using HTML5, CSS3, JavaScript, WordPress, Elementor, and WooCommerce.",
  },
  {
    title: "Responsive Web Design",
    organization: "CodersTrust",
    logo: "/Coderstrust.png",
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    year: "2020",
    duration: "8 Months",
    description:
      "Training in responsive website design using HTML5, CSS3, JavaScript, PSD-to-HTML conversion, and WordPress.",
  },
  {
    title:
      "Graphics Design & Multimedia (Animation, Audio, & Video Editing, Photo Editing)",
    organization: "BKIICT of Bangladesh Computer Council (BCC)",
    logo: bccLogo,
    logoBg: "bg-white p-1.5",
    imgClass: "w-full h-full object-contain",
    year: "2017",
    duration: "7 Months",
    description:
      "Training in graphic design, animation, audio and video editing, and photo editing using Adobe Photoshop, Illustrator, and Premiere Pro.",
  },
];

const Training = () => {
  return (
    <section
      id="training"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-[#b16cea]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#008efb]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#008efb]/10 border border-[#008efb]/30 text-[#008efb] text-xs font-semibold uppercase tracking-wider">
          <HiOutlineBadgeCheck className="text-[#008efb] text-sm" />
          <span>Continuous Upskilling</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Professional{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008efb] to-[#b16cea]">
            Training
          </span>
        </h2>

        <p className="text-base sm:text-lg text-gray-400">
          Specialized hands-on programs covering full-stack engineering, SEO, responsive design, multimedia, and communication.
        </p>
      </div>

      {/* Training Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainings.map((item) => (
          <div
            key={`${item.title}-${item.year}`}
            className="group relative bg-[#0b0f19]/90 backdrop-blur-sm border border-gray-800/80 hover:border-[#008efb]/50 rounded-2xl p-6 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4 overflow-hidden"
          >
            <div className="space-y-3.5">
              {/* Year & Duration Badges */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#008efb] bg-[#008efb]/10 border border-[#008efb]/30 px-2.5 py-1 rounded-full">
                  <HiOutlineCalendar className="text-sm" />
                  {item.year}
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-300 bg-[#101626] border border-gray-800 px-2.5 py-1 rounded-full">
                  <HiOutlineClock className="text-[#b16cea]" />
                  {item.duration}
                </span>
              </div>

              {/* Training Title */}
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#008efb] transition-colors leading-snug">
                {item.title}
              </h3>

              {/* Training Company Logo Thumbnail Before Organization Name */}
              <div className="flex items-center gap-3.5 pt-0.5">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center border border-gray-700/80 shadow-sm shrink-0 overflow-hidden ${item.logoBg}`}
                >
                  <img
                    src={item.logo}
                    alt={`${item.organization} logo`}
                    loading="lazy"
                    className={item.imgClass}
                  />
                </div>
                <span className="text-sm font-bold text-gray-100 leading-snug">
                  {item.organization}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pt-1">
                {item.description}
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#008efb] to-[#b16cea] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Training;
