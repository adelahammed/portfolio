import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import ClientReviews from "../components/ClientReviews";
import Education from "../components/Education";
import Training from "../components/Training";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <main className="relative">
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <Experience />
      <ClientReviews />
      <Education />
      <Training />
      <Contact />
    </main>
  );
};

export default Home;
