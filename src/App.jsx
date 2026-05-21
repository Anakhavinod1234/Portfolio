import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <section id="Home.jsx">
          <Home />
        </section>

        <section id="About.jsx">
          <About />
        </section>

        <section id="Education.jsx">
          <Education />
        </section>
        <section id="Skills.jsx">
          <Skills/>
        </section>

        <section id="Contact.jsx">
          <Contact />
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default App;
