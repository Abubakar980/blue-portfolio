import { ThemeProvider } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Achievements from "./components/Achievements.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Loading from "./components/Loading.jsx";
import StarField from "./components/StarField.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import { useState, useEffect } from "react";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <ThemeProvider>
      <StarField />
      {loading ? (
        <Loading />
      ) : (
        <>
          <Navbar />
          <main className="relative z-10">
            <Home hireLink="#contact" cvLink="/cv.pdf"/>
            <About />
            <Services />
            <Skills />
            <Experience />
            <Projects />
            {/* <Achievements /> */}
            <Contact />
            <ScrollToTop />
            {/* <Footer /> */}
          </main>
        </>
      )}
    </ThemeProvider>
  );
}
