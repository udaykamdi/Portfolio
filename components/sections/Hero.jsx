"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  
  const techStacks = [
    {
      title: "Frontend",
      icon: "⚛️",
      technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      technologies: ["Node.js", "Express", "Python", "SQL"]
    },
    {
      title: "AI/ML",
      icon: "🤖",
      technologies: ["TensorFlow", "Computer Vision", "ML Algorithms"]
    }
  ];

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
                <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">Available for opportunities</span>
              </div>
              
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
                Hi, I'm <span className="text-gradient-cyan">Uday Kamdi</span>
              </h1>
              
              <p className="font-body text-white/60 text-lg mb-8 max-w-2xl leading-relaxed">
                A passionate software engineer specializing in AI systems and full-stack development.
                I create intelligent solutions that bridge the gap between complex technology and user-friendly interfaces.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="px-8 py-3.5 bg-cyan-400 text-[#080B0F] font-display font-semibold rounded-lg hover:bg-cyan-300 transition-colors duration-300 flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-400/20"
                >
                  Get in Touch
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a
                  href="#projects"
                  className="px-8 py-3.5 border border-white/10 text-white/70 font-display font-semibold rounded-lg hover:border-white/30 hover:text-white transition-colors duration-300"
                >
                  View Projects
                </a>
              </div>
            </motion.div>
            
            {/* Tech stacks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="font-display font-bold text-2xl text-white mb-6">Tech Stack</h2>
              
              <div className="flex space-x-4 mb-8 border-b border-white/10">
                {techStacks.map((stack, index) => (
                  <button
                    key={stack.title}
                    onClick={() => setActiveTab(index)}
                    className={`pb-3 px-2 font-medium transition-colors ${activeTab === index ? "text-cyan-400 border-b-2 border-cyan-400" : "text-white/40"}`}
                  >
                    {stack.icon} {stack.title}
                  </button>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {techStacks[activeTab].technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-cyan-400/10 text-cyan-400 rounded-full text-sm font-medium border border-cyan-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Right column - Visual content */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              {/* Profile photo with glow */}
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-cyan-400 rounded-full blur-3xl opacity-30"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-xl shadow-cyan-400/20">
                  <img 
                    src="/profile_photo.png" 
                    alt="Uday Kamdi" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12">
                <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-cyan-400 mb-1">2+</div>
                  <div className="text-xs text-white/50">Years Exp</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-cyan-400 mb-1">5+</div>
                  <div className="text-xs text-white/50">Projects</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-2xl font-bold text-cyan-400 mb-1">10+</div>
                  <div className="text-xs text-white/50">Tech</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-3 bg-white/30 rounded-full animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
}
