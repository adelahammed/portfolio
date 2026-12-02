import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail, HiArrowUp } from "react-icons/hi";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#07090e] border-t border-gray-800/80 text-gray-400 print:hidden mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-3">
            <Link to="/" className="inline-flex items-center group">
              <img
                src="/adelweb-logo-dark-bg.png"
                alt="AdelWeb - Full-Stack Web Developer"
                className="h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Full-Stack Web Developer &amp; Webflow Expert with 4+ years of experience delivering pixel-perfect, high-performance web applications and custom websites.
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs text-gray-400 font-medium">
                Available for Full-Stack &amp; Webflow Projects
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <a href="/#about" className="hover:text-[#008efb] transition">
                  About Me
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-[#008efb] transition">
                  My Skills
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-[#008efb] transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#experience" className="hover:text-[#008efb] transition">
                  Experience
                </a>
              </li>
              <li>
                <a href="/#reviews" className="hover:text-[#008efb] transition">
                  Reviews
                </a>
              </li>
              <li>
                <a href="/#education" className="hover:text-[#008efb] transition">
                  Education
                </a>
              </li>
              <li>
                <a href="/#training" className="hover:text-[#008efb] transition">
                  Training
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-[#008efb] transition">
                  Contact
                </a>
              </li>
              <li className="col-span-2 pt-1">
                <a
                  href="/Adel_Uddin_Ahammed_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#008efb] font-semibold hover:underline"
                >
                  Resume (PDF) &rarr;
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Connect With Me
            </h4>
            <p className="text-xs text-gray-400">
              Open to contracts, freelance jobs, and full-time opportunities.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/adel250"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-[#101626] border border-gray-800 hover:border-[#008efb]/50 hover:bg-[#0077b5] hover:text-white flex items-center justify-center text-gray-300 transition"
              >
                <FaLinkedin className="text-base" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/adelahammed"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-lg bg-[#101626] border border-gray-800 hover:border-gray-700 hover:bg-gray-800 hover:text-white flex items-center justify-center text-gray-300 transition"
              >
                <FaGithub className="text-base" />
              </a>

              {/* Email */}
              <a
                href="mailto:adelahammed.25@gmail.com"
                aria-label="Send Email"
                className="w-9 h-9 rounded-lg bg-[#101626] border border-gray-800 hover:border-[#008efb]/50 hover:bg-[#008efb] hover:text-white flex items-center justify-center text-gray-300 transition"
              >
                <HiMail className="text-base" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} AdelWeb. Designed &amp; Crafted with React, Tailwind CSS &amp; Vite.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 text-gray-400 hover:text-[#008efb] font-medium transition cursor-pointer"
          >
            <span>Back to top</span>
            <HiArrowUp className="text-sm" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
