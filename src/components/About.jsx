import React from "react";

function About() {
  return (
    // ഹോം പേജിനും എഡ്യൂക്കേഷൻ പേജിനും മാച്ചായ പുതിയ കളർ തീം: Rich Dark Purple
    <div className="min-h-screen bg-[#0f0c20] flex items-center justify-center px-6">
      
      {/* Glass Card */}
      <div className="relative max-w-2xl p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group">
        
        {/* Glow Effects - പുതിയ പർപ്പിൾ/പിങ്ക് തീമിൽ */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:scale-125 transition duration-700"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl group-hover:scale-125 transition duration-700"></div>

        {/* Heading - Fuchsia to Violet Gradient */}
        <h1 className="relative text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 to-violet-300 mb-6 tracking-wide">
          About Me
        </h1>

        {/* Paragraph */}
        <p className="relative text-purple-100/90 leading-8 text-lg tracking-wide">
          I am currently studying to become a{" "}
          <span className="text-fuchsia-300 font-semibold">
            Software Engineer
          </span>.
          <br />
          I enjoy learning new technologies and solving problems through coding.
          Passionate about creating modern, user-friendly, and visually appealing web applications.
        </p>

        {/* Decorative Line - Fuchsia to Violet */}
        <div className="relative mt-8 w-24 h-1 rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-500"></div>
      </div>
    </div>
  );
}

export default About;
