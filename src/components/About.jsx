import React from 'react';
import { Award, GraduationCap, Cpu, ShieldCheck, Code, Calendar, CheckCircle2, MapPin } from 'lucide-react';

const About = () => {
  const statCards = [
    {
      icon: <Code className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      value: "600+",
      label: "DSA Problems Solved",
      subtext: "Across LeetCode & GeeksforGeeks",
      bg: "bg-primary-50/70 dark:bg-primary-950/40 border-primary-200/60 dark:border-primary-800/60"
    },
    {
      icon: <Cpu className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      value: "1.2B+",
      label: "CAN Messages Pipeline",
      subtext: "High-throughput CAN bus data engineering",
      bg: "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-200/60 dark:border-indigo-800/60"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      value: "98%",
      label: "Intrusion Detection",
      subtext: "Multi-class accuracy on vehicular networks",
      bg: "bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-800/60"
    }
  ];

  const educationList = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Netaji Subhas University of Technology (NSUT)",
      period: "2023 – 2027",
      score: "CGPA: 7.70",
      location: "New Delhi, India",
      details: "Focusing on Software Engineering, Data Structures & Algorithms, AI/ML, Operating Systems, and Database Systems."
    },
    {
      degree: "Class XII (Senior Secondary)",
      institution: "St. John's Academy",
      period: "2022 – 2023",
      score: "Percentage: 76%",
      location: "India",
      details: "Science stream with Physics, Chemistry, and Mathematics focus."
    },
    {
      degree: "Class X (Secondary)",
      institution: "St. John's Academy",
      period: "2020 – 2021",
      score: "Percentage: 80%",
      location: "India",
      details: "Strong foundational performance in Mathematics and Science."
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            01. About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Curious Builder. Problem Solver. Engineer.
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Driven by curiosity to understand how complex software systems operate under the hood.
          </p>
        </div>

        {/* Bio & Stat Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Bio text (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
            <p>
              I'm a Computer Science student at <strong className="text-slate-900 dark:text-white">Netaji Subhas University of Technology (NSUT)</strong> graduating in 2027. My passion lies in software engineering, backend systems, and AI/ML — especially tackling problems that keep me at the screen just a little too long.
            </p>
            <p>
              My engineering philosophy revolves around <span className="font-semibold text-primary-600 dark:text-primary-400">building, breaking, debugging, and rebuilding</span> until every piece of the system clicks cleanly into place.
            </p>
            <p>
              Whether it's creating an AI gateway for LLM orchestration, scaling data pipelines for vehicular network security, or building full-stack web applications, my target is always the same: turning an idea from <span className="italic font-serif text-slate-900 dark:text-white">"what if?"</span> into something people can actually use.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>AI Infrastructure & Gateways</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>High-Performance Backend APIs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500" />
                <span>Deep Learning & Intrusion Detection</span>
              </div>
            </div>
          </div>

          {/* Stats Cards (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {statCards.map((stat, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md ${stat.bg}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {stat.subtext}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Education Timeline */}
        <div className="mt-16 bg-white dark:bg-slate-900/60 p-6 sm:p-10 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">Education Timeline</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Academic background & qualifications</p>
            </div>
          </div>

          <div className="relative border-l-2 border-primary-200 dark:border-primary-900/60 ml-3 sm:ml-6 space-y-10">
            {educationList.map((item, index) => (
              <div key={index} className="relative pl-6 sm:pl-8 group">
                
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-2 border-primary-500 group-hover:scale-125 group-hover:bg-primary-500 transition-all duration-300"></div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <h5 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.degree}
                  </h5>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/80 border border-primary-200/60 dark:border-primary-800/60 w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                </div>

                <div className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-1">
                  {item.institution}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  {item.details}
                </p>

                <div className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  {item.score}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
