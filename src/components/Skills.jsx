import React from 'react';
import { Code, Globe, Database, Cpu, Terminal, BookOpen, Award, Check } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-5 h-5 text-primary-600 dark:text-primary-400" />,
      skills: ["C++", "Python", "JavaScript"],
      color: "border-primary-200/80 dark:border-primary-800/80"
    },
    {
      title: "Web Technologies",
      icon: <Globe className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      skills: ["HTML", "CSS", "Node.js", "Express.js", "REST APIs", "Vercel AI SDK"],
      color: "border-sky-200/80 dark:border-sky-800/80"
    },
    {
      title: "Databases",
      icon: <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      skills: ["SQL", "MongoDB", "PostgreSQL"],
      color: "border-indigo-200/80 dark:border-indigo-800/80"
    },
    {
      title: "AI / ML & GenAI",
      icon: <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      skills: ["Machine Learning", "Deep Learning", "Prompt Engineering", "OpenAI API (GenAI)"],
      color: "border-purple-200/80 dark:border-purple-800/80"
    },
    {
      title: "Tools & Platforms",
      icon: <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      skills: ["Git", "GitHub", "Postman", "Canva", "VS Code"],
      color: "border-emerald-200/80 dark:border-emerald-800/80"
    },
    {
      title: "Core CS Fundamentals",
      icon: <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      skills: ["Data Structures & Algorithms", "DBMS", "OOP", "Operating Systems", "Computer Networks"],
      color: "border-amber-200/80 dark:border-amber-800/80"
    }
  ];

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            04. Tech Stack & Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Arsenal
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Languages, frameworks, databases, and core computer science foundations.
          </p>
        </div>

        {/* DSA Achievement Callout Banner */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-primary-600 via-blue-600 to-indigo-700 text-white shadow-lg shadow-primary-500/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md shrink-0">
              <Award className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-primary-200 font-semibold">
                DSA Achievement
              </div>
              <h4 className="text-xl sm:text-2xl font-bold">
                Solved 600+ DSA problems across LeetCode and Codeforces
              </h4>
            </div>
          </div>
          <a
            href="https://github.com/Aditya-112"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-white text-primary-700 font-bold text-sm hover:bg-primary-50 transition-colors shrink-0 shadow-sm"
          >
            View GitHub Profile
          </a>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className={`bg-white dark:bg-slate-900/80 p-6 rounded-2xl border ${cat.color} shadow-subtle hover:shadow-subtle-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    {cat.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 hover:border-primary-400 dark:hover:border-primary-500 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
