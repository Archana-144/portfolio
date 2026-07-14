import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import NotFound from "../pages/NotFound";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";

const AppRoutes = ({ darkMode, toggleTheme }) => {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home darkMode={darkMode} toggleTheme={toggleTheme} />}
      />

      <Route
        path="/about"
        element={<About darkMode={darkMode} toggleTheme={toggleTheme} />}
      />

      <Route path="*" element={<NotFound />} />
      <Route
  path="/projects"
  element={
    <Projects
      darkMode={darkMode}
      toggleTheme={toggleTheme}
    />
  }
/>
<Route
    path="/contact"
    element={
        <Contact
            darkMode={darkMode}
            toggleTheme={toggleTheme}
        />
    }
/>

    </Routes>
  );
};

export default AppRoutes;