
"use client";

import { motion } from "framer-motion";

export default function Hero() {

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left column - Text content */}
          <div className="space-y-12">

            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">
                  Available for opportunities
                </span>
              </div>

              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
                Hi, I'm <span className="text-gradient-cyan">Uday Kamdi</span>
              </h1>

              <p className="font-body text-white/60 text-lg mb-8 max-w-2xl leading-relaxed">
                A Software Engineer with experience in .NET Application Development, Full Stack Development, SQL Database Management, and AI-based solutions. I enjoy building practical software solutions, developing responsive web applications, and transforming business requirements into efficient, user-friendly applications.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="px-8 py-3.5 bg-cyan-400 text-[#080B0F] font-display font-semibold rounded-lg hover:bg-cyan-300 transition-colors duration-300 flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-400/20"
                >
                  Get in Touch
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 border border-white/10 text-white/70 font-display font-semibold rounded-lg hover:border-white/30 hover:text-white transition-colors duration-300"
                >
                  View Curriculum Vitae [C.V]
                </a>
              </div>
            </motion.div>

          </div>

          {/* Right column - Visual content */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Profile photo with glow */}
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400 rounded-full blur-3xl opacity-30"></div>

                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-xl shadow-cyan-400/20">
                  <img
                    src="/profile_photo.png"
                    alt="Uday Kamdi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Software Engineer Title */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center mt-8 w-full"
              >
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide">
                  Software Engineer
                </h2>

                <p className="text-sm font-mono text-cyan-400 tracking-[0.3em] mt-2 uppercase">
                  Software Developer | Website Developer
                </p>

                <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

    </section>
  );
}
