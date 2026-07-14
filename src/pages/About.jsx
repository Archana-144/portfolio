import Navbar from "../components/Navbar/Navbar";
import AboutSection from "../components/AboutSection/AboutSection";
import Education from "../components/Education/Education";
import Experience from "../components/Experience/Experience";
import Skills from "../components/Skills/Skills";
import Footer from "../components/Footer/Footer";
import Publications from "../components/Publications/Publications";
const About = ({ darkMode, toggleTheme }) => {
  return (
    <>
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <AboutSection />

      <Education />

      <Experience />


<Publications />


      <Skills />
      <Footer />
    </>
  );
};

export default About;