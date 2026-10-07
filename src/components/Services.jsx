import React from 'react';
import { Layout, Sparkles, Server, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Web Development",
      icon: <Layout className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      description: "Responsive, modern websites and interactive web applications built for speed, performance, and usability.",
      techStack: "React, Node.js, Express, Tailwind CSS",
      bgGradient: "from-blue-500/10 to-transparent"
    },
    {
      title: "AI Integration",
      icon: <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      description: "LLM-powered features, prompt engineering, AI gateways, model routing, and intelligent agent workflows.",
      techStack: "OpenAI API, Gemini API, Vercel AI SDK, PyTorch",
      bgGradient: "from-indigo-500/10 to-transparent"
    },
    {
      title: "Backend Development",
      icon: <Server className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
      description: "Scalable REST APIs, clean database schema design, streaming endpoints, and modular microservice architectures.",
      techStack: "FastAPI, Node.js, PostgreSQL, MongoDB, SQL",
      bgGradient: "from-sky-500/10 to-transparent"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            05. Services & Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How I Can Help You
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            End-to-end engineering from concept design to production deployment.
          </p>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900/80 p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle hover:shadow-subtle-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h4>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
                  Stack:
                </span>
                <span className="text-xs font-mono font-semibold text-primary-700 dark:text-primary-300">
                  {service.techStack}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Short Callout line */}
        <div className="text-center pt-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary-50 dark:bg-primary-950/80 border border-primary-200 dark:border-primary-800/80 text-slate-800 dark:text-slate-200 font-medium hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors shadow-sm"
          >
            <span className="text-base font-semibold">Have an idea? <span className="text-primary-600 dark:text-primary-400">Let's build it.</span></span>
            <ArrowRight className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Services;
