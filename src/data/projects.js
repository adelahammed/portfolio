import fitlogImg from "../assets/projects/fitlog.png";
import bazardorImg from "../assets/projects/bazardor.png";
import wedplanImg from "../assets/projects/Wedplan.png";
import alluviumImg from "../assets/projects/alluvium.png";
import firstthoughtImg from "../assets/projects/firstthought.png";
import greenermeImg from "../assets/projects/greenerme.png";
import sprkImg from "../assets/projects/SPRK – We SPRK Conversions.png";
import ezblocksImg from "../assets/projects/EZblocks - Build Today, Change Tomorrow.png";

export const projectTabs = [
  { id: "webflow", label: "Webflow Projects" },
  { id: "react", label: "React Projects" },
  { id: "wordpress", label: "WordPress Projects" },
];

export const projectsData = [
  // 1. Webflow Projects (First tab)
  {
    id: "webflow-1",
    tab: "webflow",
    title: "Alluvium Media - DeepTech Video Agency",
    category: "Webflow CMS",
    image: alluviumImg,
    description:
      "A conversion-focused agency site for a DeepTech video storytelling studio. It has a client logo marquee, case studies, a blog CMS, testimonials, an FAQ and Calendly booking.",
    technologies: ["Webflow", "Webflow CMS", "Calendly", "YouTube Embed"],
    live: "https://www.alluviummedia.com/",
    github: null,
  },
  {
    id: "webflow-2",
    tab: "webflow",
    title: "First Thought IT - IT Consulting Portfolio",
    category: "Webflow Portfolio",
    image: firstthoughtImg,
    description:
      "A clean personal-brand site for an IT leader. It covers services, work experience timeline, past partnerships and dedicated service pages.",
    technologies: ["Webflow", "Custom Interactions", "SVG Graphics"],
    live: "https://first-thought-it.webflow.io/",
    github: null,
  },
  {
    id: "webflow-3",
    tab: "webflow",
    title: "Greener Me - Sydney Garden Services",
    category: "Webflow Website",
    image: greenermeImg,
    description:
      "A local-business site for garden design and maintenance. It has commercial and residential sections, a gallery, testimonials, a careers section with CV upload and site-visit booking forms.",
    technologies: ["Webflow", "Forms", "Google Analytics", "Responsive Design"],
    live: "https://www.greener-me.com.au/",
    github: null,
  },

  // 2. React Projects (Second tab)
  {
    id: "react-1",
    tab: "react",
    title: "Wedplan - Luxury Wedding Planning",
    category: "React / Next.js",
    image: wedplanImg,
    description:
      "An exclusively curated luxury wedding planning web platform featuring prestigious venues, photographers, bespoke florists, master caterers, service browsing, and user authentication.",
    technologies: ["React.js", "Tailwind CSS", "Responsive UI", "Vercel"],
    live: "https://wedplan-client-omega-nine.vercel.app/",
    github: "https://github.com/adelahammed/wedplan-client",
  },
  {
    id: "react-2",
    tab: "react",
    title: "FitLog - Workout Library",
    category: "React / Next.js",
    image: fitlogImg,
    description:
      "A modern workout library with 12 exercises across all major muscle groups. It has detail pages, ratings, a “My Plan” list and saved workouts, in a responsive layout.",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Vercel"],
    live: "https://a6-fitlog.vercel.app/",
    github: "https://github.com/adelahammed/a6-fitlog",
  },
  {
    id: "react-3",
    tab: "react",
    title: "বাজার দর - Market Price Tracker",
    category: "React / Next.js",
    image: bazardorImg,
    description:
      "A Bangla price tracker for everyday essentials. It shows daily price changes with up/down indicators, 33 products, product detail pages and sign in/sign up.",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Vercel"],
    live: "https://a7-bazardor-pi.vercel.app/",
    github: "https://github.com/adelahammed/a7-bazardor",
  },

  // 3. WordPress Projects (Third tab)
  {
    id: "wp-1",
    tab: "wordpress",
    title: "SPRK – We Spark Conversions",
    category: "WordPress Agency",
    image: sprkImg,
    description:
      "A bold, conversion-focused digital & creative agency website for SPRK showcasing brand strategy, UX/UI design, performance media, and interactive service showcases.",
    technologies: ["WordPress", "Custom Layout", "Animations", "Responsive Design"],
    live: "https://wearesprk.com/",
    github: null,
  },
  {
    id: "wp-2",
    tab: "wordpress",
    title: "EZblocks - Build Today, Change Tomorrow",
    category: "WordPress Website",
    image: ezblocksImg,
    description:
      "A Canadian business website for reusable, modular interlocking wooden building blocks used for patios, events, and pop-ups, featuring interactive 3D exploration and quote requests.",
    technologies: ["WordPress", "Interactive 3D", "Quote Forms", "Responsive Design"],
    live: "https://www.ezblocks.ca/",
    github: null,
  },
];

export default projectsData;
