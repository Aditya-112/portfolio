import React from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, Cpu, Zap, Layers, RefreshCw } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer Intern",
      company: "LARC AI",
      period: "June 2025",
      type: "Internship",
      location: "Remote / Hybrid",
      description: "Focused on AI Infrastructure, LLM Orchestration, and Real-Time Streaming Systems.",
      bullets: [
        "Built an AI gateway providing a unified API layer across multiple LLM providers, abstracting provider-specific authentication, request/response formats, and API differences.",
        "Designed a Transformer-based Model Router that selects suitable AI models dynamically based on request characteristics, latency constraints, and model capabilities.",
        "Developed reusable frontend components and scalable backend APIs for model management, enabling live configuration updates and seamless developer workflows.",
        "Implemented real-time streaming of AI responses (Server-Sent Events / WebSockets) for low-latency interactive user experiences."
      ],
      techTags: ["LLM APIs", "Transformers", "REST APIs", "Streaming", "AI Gateway", "System Design"],
      highlightColor: "from-blue-500 to-primary-600"
    }
  ];

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            02. Work Experience
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Industry & Research Experience
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Engineering scalable systems, AI infrastructure, and production backend services.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-subtle hover:shadow-subtle-hover hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${exp.highlightColor}`}></div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h4>
                      <div className="text-base font-semibold text-primary-600 dark:text-primary-400 flex items-center gap-2">
                        <span>{exp.company}</span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="text-xs font-normal text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/80 border border-primary-200/70 dark:border-primary-800/70">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Bullet points */}
              <div className="py-6 space-y-3">
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 shrink-0"></div>
                    <p className="leading-relaxed">{bullet}</p>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium mr-2">
                  Technologies:
                </span>
                {exp.techTags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
