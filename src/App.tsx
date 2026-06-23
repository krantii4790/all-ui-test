import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Experience from "./components/experience/Experience";
import Achievements from "./components/achievements/Achievements";
import Testimonials from "./components/testimonials/Testimonials";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import ParticleBackground from "./components/background/ParticleBackground";
import CursorSpotlight from "./effects/CursorSpotlight";

function App() {
  return (
    <>
      <CursorSpotlight />
      <ParticleBackground />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;