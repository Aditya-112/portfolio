import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projectsList = [
    {
      id: 'veloura',
      title: 'Veloura – AI-Powered Digital Wardrobe Platform',
      timeframe: 'Sep 2026',
      category: 'AI & Full-Stack Platform',
      description: 'Full-stack digital wardrobe platform leveraging Gemini API for automated clothing analysis and personalized outfit recommendations.',
      features: [
        'Built a full-stack digital wardrobe platform using React.js, Node.js, Express.js, and MongoDB, leveraging Gemini API for automated clothing analysis and personalized outfit recommendations.',
        'Integrated LLM-powered attribute extraction to automatically identify garment categories, colors, patterns, materials, and other clothing metadata from uploaded images.',
        'Implemented secure authentication using Clerk, cloud-based image storage with Cloudinary, and modular REST APIs for wardrobe management, personalized search, favorites, and outfit recommendations.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Clerk', 'Cloudinary'],
      demoUrl: 'https://veloura-flame-chi.vercel.app/login',
      githubUrl: 'https://github.com/Aditya-112/Veloura-',
      typeBadge: 'Featured AI Project',
      graphic: (
        <div className="w-full rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md group-hover:shadow-xl transition-all duration-300">
          <img 
            src="/veloura-preview.jpg" 
            alt="Veloura AI Digital Wardrobe Dashboard" 
            className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
          />
        </div>
      )
    },
    {
      id: 'securevanet',
      title: 'SecureVANET-AI: AI-Powered Intrusion Detection System for Vehicular Networks',
      timeframe: 'June 2026',
      category: 'Deep Learning & Cybersecurity',
      description: 'End-to-end Intrusion Detection System (IDS) for Vehicular Ad-hoc Networks (VANETs), processing 1.2B+ CAN bus messages.',
      features: [
        'Engineered an end-to-end Intrusion Detection System (IDS) for Vehicular Ad-hoc Networks (VANETs), developing a pipeline to process 1.2B+ CAN bus messages through feature engineering, preprocessing, and sequence generation for multiclass attack detection.',
        'Developed a custom Transformer-BiLSTM-Attention architecture in PyTorch, leveraging cross-dataset fine-tuning on multiple public CAN intrusion datasets to achieve up to 98% detection accuracy with improved generalization.',
        'Built a production-ready full-stack application using React, FastAPI, and PostgreSQL, featuring live CAN bus monitoring, CSV-based traffic analysis, prediction history, confidence visualization, and an interactive SOC-style dashboard for real-time cybersecurity analytics.'
      ],
      tech: ['PyTorch', 'React', 'FastAPI', 'PostgreSQL', 'BiLSTM-Attention'],
      githubUrl: 'https://github.com/Aditya-112/SecureVANET-AI',
      typeBadge: '1.2B+ Data Pipeline',
      graphic: (
        <div className="w-full rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md group-hover:shadow-xl transition-all duration-300">
          <img 
            src="/securevanet-preview.jpg" 
            alt="SecureVANET-AI Real-Time Intrusion Detection SOC Dashboard" 
            className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
          />
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            03. Featured Work
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Projects That Solve Real Problems
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A selection of software systems and AI models built with precision and intent.
          </p>
        </div>

        {/* Projects Stack */}
        <div className="space-y-16">
          {projectsList.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-subtle hover:shadow-subtle-hover transition-all duration-300 group flex flex-col"
            >
              {/* Top Direct Image Showcase Banner */}
              <div className="p-3 sm:p-5 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-800">
                {project.graphic}
              </div>

              {/* Bottom Project Details & Actions */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Header */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/80 border border-primary-200/80 dark:border-primary-800/80">
                      {project.typeBadge}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.timeframe}
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Key Features List */}
                <div className="space-y-2">
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                    Key Highlights:
                  </span>
                  {project.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0"></div>
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-md shadow-primary-500/20 transition-all hover:scale-105"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
