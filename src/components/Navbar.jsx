import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-[4px]">
          <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
            Anakha
          </span>
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8">

          <li>
            <a
              href="#Home.jsx"
              className="text-gray-300 hover:text-cyan-400 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#About.jsx"
              className="text-gray-300 hover:text-cyan-400 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#Education.jsx"
              className="text-gray-300 hover:text-cyan-400 transition duration-300"
            >
              Education
            </a>
          </li>

          <li>
            <a
              href="#Skills.jsx"
              className="text-gray-300 hover:text-cyan-400 transition duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#Contact.jsx"
              className="text-gray-300 hover:text-cyan-400 transition duration-300"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Button */}
        <button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2 text-white font-semibold hover:scale-105 transition duration-300">
          Login
        </button>

      </div>
    </nav>
  );
}

export default Navbar;