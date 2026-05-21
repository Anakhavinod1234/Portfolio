import React from "react";

function Contact() {
  return (
    // മറ്റ് പേജുകൾക്ക് മാച്ചായ പുതിയ കളർ തീം: Rich Dark Purple/Violet ഗ്രേഡിയന്റ്
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c20] via-[#151032] to-[#241442] flex items-center justify-center px-6">
      
      {/* Contact Card */}
      <section className="relative w-full max-w-lg p-10 rounded-[30px] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden group">
        
        {/* Background Glow Effects - പുതിയ പർപ്പിൾ/പിങ്ക് തീമിൽ */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl"></div>

        {/* Heading - Fuchsia to Violet Gradient */}
        <h2 className="relative text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 to-violet-300 mb-12 tracking-wide">
          Contact Me
        </h2>

        {/* Contact Links */}
        <div className="relative flex flex-col gap-6">

          {/* Email */}
          <a
            href="mailto:anakhakarthu0508@gmail.com"
            className="group flex items-center justify-between bg-white/5 border border-fuchsia-500/20 hover:border-fuchsia-500/50 px-6 py-5 rounded-2xl transition-all duration-500 hover:scale-105"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-fuchsia-300">
                Email
              </p>

              <p className="text-white text-lg font-medium mt-1">
                anakhakarthu0508@gmail.com
              </p>
            </div>

            {/* Email Icon - Fuchsia Theme */}
            <div className="w-12 h-12 rounded-full bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-300 text-xl group-hover:rotate-12 transition duration-500">
              ✉
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:7736349557"
            className="group flex items-center justify-between bg-white/5 border border-violet-500/20 hover:border-violet-500/50 px-6 py-5 rounded-2xl transition-all duration-500 hover:scale-105"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-violet-300">
                Phone
              </p>

              <p className="text-white text-lg font-medium mt-1">
                +91 7736349557
              </p>
            </div>

            {/* Phone Icon - Violet Theme */}
            <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-300 text-xl group-hover:-rotate-12 transition duration-500">
              ☎
            </div>
          </a>
        </div>

        {/* Decorative Bottom Line - Fuchsia to Violet */}
        <div className="relative mt-10 mx-auto w-28 h-1 rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-500"></div>
      </section>
    </div>
  );
}

export default Contact;
