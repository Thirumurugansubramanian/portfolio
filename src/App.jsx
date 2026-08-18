import { useState } from "react";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      {!loading && (
        <>
          <Nav />
          <main>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Education />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}
