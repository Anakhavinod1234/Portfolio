import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-[#1e293b] text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>

      
      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-24">

        <section className="w-full max-w-md">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-center">

            {/* Profile Image */}
            <div className="flex justify-center mb-5">

              <img
                className="w-24 h-24 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:scale-105 transition duration-500"
                src="/image/image.jpeg"
                alt="Anakha"
              />

            </div>

            {/* Name */}
            <h1 className="text-4xl font-extrabold tracking-wide mb-3 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              Anakha A V
            </h1>

            {/* Typing Text */}
            <h2 className="text-cyan-300 text-lg font-medium mb-5 animate-pulse">
              Future Software Engineer
            </h2>

            {/* Description */}
            <p className="text-gray-300 text-base leading-relaxed">
              Software Engineering Student passionate about
              building modern web applications and creating
              beautiful user experiences using React and
              Tailwind CSS.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex justify-center gap-4">

              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition duration-300 px-6 py-3 rounded-full font-semibold shadow-lg">
                Login
              </button>

              <button className="border border-pink-400 hover:bg-pink-500 hover:text-white transition duration-300 px-6 py-3 rounded-full font-semibold">
                Portfolio
              </button>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

export default Home;

