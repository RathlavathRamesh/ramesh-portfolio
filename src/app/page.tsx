import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import AboutSection from "./components/AboutSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <Projects />
        <Experience />
        <AboutSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
