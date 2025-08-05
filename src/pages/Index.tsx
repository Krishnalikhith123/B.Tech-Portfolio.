import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Internships from "@/components/portfolio/Internships";
import CodingContests from "@/components/portfolio/coding";
import Certifications from "@/components/portfolio/certifications";
import AcedamicAchievements from "@/components/portfolio/achievements";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Internships />
      <CodingContests/>
      <Certifications/>
     
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
