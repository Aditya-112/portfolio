import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Phone, Code2, Sparkles, Terminal, FileText } from 'lucide-react';

const Hero = ({ onOpenResume }) => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative">
      {/* Soft background blue glow accents */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-primary-200/40 dark:bg-primary-900/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute top-60 left-0 w-72 h-72 bg-blue-100/50 dark:bg-blue-950/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 animate-fade-up">
            
            {/* Main Title & Subhead */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-primary-500 to-blue-700 dark:from-primary-400 dark:to-blue-300">Aditya Jareda</span>.
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300">
                CS student at <span className="font-semibold text-slate-900 dark:text-white">NSUT</span> · Software Engineer · AI/ML Enthusiast
              </p>
            </div>

            {/* Core Tagline */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 shadow-subtle backdrop-blur-sm">
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg italic font-serif leading-relaxed">
                "I turn random ideas into things that actually work."
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs font-mono text-primary-600 dark:text-primary-400 font-medium">
                <Terminal className="w-3.5 h-3.5" />
                <span>build -&gt; break -&gt; debug -&gt; rebuild until it clicks</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 active:bg-primary-800 shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                <span>Contact Me</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                title="View Resume"
              >
                <FileText className="w-4 h-4" />
                <span className="text-sm">Resume</span>
              </button>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold mr-2">Connect:</span>
              
              <a
                href="https://github.com/Aditya-112"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 shadow-sm hover:scale-105"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://leetcode.com/u/adityajareda4001/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 shadow-sm hover:scale-105 font-mono font-bold text-xs flex items-center justify-center w-10 h-10"
                aria-label="LeetCode Profile"
                title="LeetCode Profile"
              >
                LC
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-jareda-064811341/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 shadow-sm hover:scale-105"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href="mailto:aditya.jareda.ug23@nsut.ac.in"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 shadow-sm hover:scale-105"
                aria-label="Email Aditya"
              >
                <Mail className="w-5 h-5" />
              </a>

              <a
                href="tel:+918745088048"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 shadow-sm hover:scale-105"
                aria-label="Call Aditya"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Profile Picture Container */}
          <div className="relative flex justify-center items-center">
            
            {/* Outer Decorative Gradient Ring */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-tr from-primary-400 via-blue-500 to-sky-300 dark:from-primary-600 dark:via-blue-600 dark:to-sky-400 shadow-xl shadow-primary-500/15 glow-avatar relative group">
              
              {/* Inner White Container */}
              <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center p-1.5 relative">
                
                {/* Profile Photo Image */}
                <div className="w-full h-full rounded-full overflow-hidden relative group">
                  <img 
                    src="/profile.jpg" 
                    alt="Aditya Jareda" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

              </div>

              {/* Float Pill 1 */}
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 sm:p-3 rounded-2xl shadow-lg flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">DSA Problems</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white font-mono">600+ Solved</div>
                </div>
              </div>

              {/* Float Pill 2 */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 sm:p-3 rounded-2xl shadow-lg flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 font-bold font-mono text-xs">
                  AI
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Focus Area</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">AI/ML & Systems</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
