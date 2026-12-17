"use client";

import { FadeIn, SectionLabel } from "@/components/ui/Motion";
import { personalInfo } from "@/data/portfolio";

const stats = [
  { value: "2+", label: "Years Building" },
  { value: "5+", label: "Projects Shipped" },
  { value: "10+", label: "Technologies" },
  { value: "8+", label: "Certificates" },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: profile and stats */}
          <div>
            <FadeIn>
              
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-8 mb-10">
                {stats.map((stat, i) => (
                  <FadeIn key={stat.label} delay={i * 0.1}>
                    <div className="glass rounded-2xl p-6 group hover:border-cyan-400/30 transition-all duration-300 hover:-translate-y-1 bg-white/10 backdrop-blur-lg border border-white/10">
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-cyan mb-1">
                        {stat.value}
                      </div>
                      <div className="font-body text-white/40 text-sm">{stat.label}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: text */}
          <div>
            <FadeIn>
              <SectionLabel label="01 — About" />
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6 leading-tight">
                I turn ideas into{" "}
                <span className="text-gradient-cyan">practical software solutions.</span>
              </h2>
              <p className="font-body text-white/50 leading-relaxed mb-6 text-base sm:text-lg">
                {personalInfo.about}
              </p>
              <p className="font-body text-white/40 leading-relaxed text-sm sm:text-base mb-8">
                I'm passionate about learning new technologies, writing clean and maintainable code, and transforming complex requirements into reliable, user-friendly applications.
              </p>
              
              {/* Contact info */}
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  className="px-6 py-3 bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 rounded-lg hover:bg-cyan-400/20 transition-colors duration-300 flex items-center gap-2"
                >
                  <span>Send Email</span>
                </a>
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white/5 text-white/70 border border-white/10 rounded-lg hover:bg-white/10 hover:text-white transition-colors duration-300 flex items-center gap-2"
                >
                  <span>LinkedIn</span>
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}