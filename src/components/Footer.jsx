// Footer.jsx

import React from "react";

function Footer() {
  return (
    // പുതിയ തീമിന് അനുയോജ്യമായ പ്രീമിയം ഡാർക്ക് പർപ്പിൾ ബാക്ക്ഗ്രൗണ്ട്
    <footer className="relative overflow-hidden border-t border-fuchsia-500/20 bg-[#0c0a1c] text-white">

      {/* Background Glow - ഫ്യൂഷിയ & വയലറ്റ് തീമിൽ */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl pointer-events-none"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-4xl font-black tracking-[4px]">
            <span className="bg-gradient-to-r from-fuchsia-300 via-pink-100 to-violet-300 bg-clip-text text-transparent">
              Anakha
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-purple-200/80">
            Creating futuristic web experiences with React,
            Tailwind CSS, and modern UI designs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Quick Links
          </h3>

          <ul className="mt-6 space-y-5">

            {[
              { name: "Home", path: "home" },
              { name: "About", path: "about" },
              { name: "Education", path: "education" },
              { name: "Skills", path: "skills" },
              { name: "Contact", path: "contact" },
            ].map((item) => (
              <li key={item.name}>
                <a
                  href={item.path}
                  className="group flex items-center text-lg text-purple-200/80 transition duration-300 hover:text-fuchsia-300"
                >
                  <span className="mr-2 text-fuchsia-400 transition duration-300 group-hover:translate-x-2">
                    →
                  </span>

                  {item.name}
                </a>
              </li>
            ))}

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Contact
          </h3>

          <p className="mt-6 text-lg text-purple-200/80">
            anakhakarthu0508@gmail.com
          </p>

          <p className="mt-3 text-lg text-purple-200/80">
            +91 7736349557
          </p>

          {/* Social Icons */}
          <div className="mt-8 flex gap-5">

            {["F", "I", "T"].map((icon) => (
              <div
                key={icon}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-fuchsia-500/20 bg-white/5 text-xl font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-fuchsia-400 hover:bg-gradient-to-r hover:from-fuchsia-500 hover:to-violet-500"
              >
                {icon}
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative z-10 border-t border-fuchsia-500/10 py-6 text-center text-purple-300/40">
        © 2026 Anakha A V | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;
