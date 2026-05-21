import React from "react";

function Home() {
  return (
    // പുതിയ കളർ തീം: Rich Dark Purple/Indigo ഗ്രേഡിയന്റ്
    <div className="w-screen h-screen max-h-screen bg-gradient-to-br from-[#0f0c20] via-[#151032] to-[#241442] text-white overflow-hidden relative flex items-center justify-center p-6">

      {/* ബാക്ക്ഗ്രൗണ്ടിൽ പുതിയ തീമിന് ഇണങ്ങുന്ന മനോഹരമായ സോഫ്റ്റ് ലൈറ്റ് ഗ്ലോ (Pink & Violet) */}
      <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-fuchsia-500 opacity-15 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-violet-400 opacity-20 blur-3xl rounded-full pointer-events-none"></div>

      {/* ബോക്സ് ഇല്ലാത്ത മെയിൻ ഉള്ളടക്കം */}
      <div className="w-full max-w-xl text-center z-10">

        {/* പ്രൊഫൈൽ ഇമേജ് (Pink/Purple ഗ്ലോയോട് കൂടി) */}
        <div className="flex justify-center mb-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-violet-500 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>
            <img
              className="w-28 h-28 rounded-full object-cover border-4 border-white/20 relative z-10 hover:scale-105 transition duration-500 shadow-2xl"
              src="/image/image.jpeg"
              alt="Anakha"
            />
          </div>
        </div>

        {/* Name (Pink-Violet Gradient Text) */}
        <h1 className="text-4xl md:text-5xl font-black tracking-wide mb-3 bg-gradient-to-r from-fuchsia-300 via-pink-100 to-violet-300 bg-clip-text text-transparent drop-shadow-sm">
          Anakha A V
        </h1>

        {/* Typing Text */}
        <h2 className="text-fuchsia-300 text-xl font-semibold mb-6 tracking-wide animate-pulse">
          Future Software Engineer
        </h2>

        {/* Description */}
        <p className="text-purple-100/90 text-base md:text-lg leading-relaxed max-w-md mx-auto drop-shadow">
          Software Engineering Student passionate about
          building modern web applications and creating
          beautiful user experiences using React and
          Tailwind CSS.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-5">
          {/* Login Button (Pink-Purple Gradient) */}
          <button className="bg-gradient-to-r from-fuchsia-500 to-violet-500 hover:scale-105 active:scale-95 transition duration-300 px-8 py-3.5 rounded-full font-bold shadow-lg shadow-black/40 text-white w-36">
            Login
          </button>
          {/* Portfolio Button */}
          <button className="bg-white/5 hover:bg-white/10 active:scale-95 border border-white/20 transition duration-300 px-8 py-3.5 rounded-full font-semibold backdrop-blur-sm w-36">
            Portfolio
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;
