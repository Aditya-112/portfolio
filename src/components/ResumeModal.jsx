import React from 'react';
import { X, Download, FileText, ExternalLink, Github, Linkedin, Award, UserCheck } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const content = `ADITYA JAREDA
+91-8745088048 | aditya.jareda.ug23@nsut.ac.in | LinkedIn: https://www.linkedin.com/in/aditya-jareda-064811341/ | LeetCode: https://leetcode.com/u/adityajareda4001/ | GitHub: https://github.com/Aditya-112

===================================================================
EDUCATION
===================================================================
Course: B.Tech (Computer Science and Engineering)
College / University: Netaji Subhas University of Technology
Year: 2023–2027 | CGPA: 7.70

Course: Board (Class XII)
College / University: St. John's Academy
Year: 2022–2023 | Percentage: 76%

Course: Board (Class X)
College / University: St. John's Academy
Year: 2020–2021 | Percentage: 80%

===================================================================
EXPERIENCE
===================================================================
Software Engineer Intern | LARC AI (June 2025)
- Developed a unified AI gateway integrating multiple LLM providers through a standardized API, abstracting provider-specific authentication, request/response formats, and integration logic.
- Designed a Transformer-based model router to select suitable LLMs based on request characteristics and model capabilities.
- Engineered reusable frontend components and backend APIs for model management, enabling real-time AI response streaming and seamless model interactions.

===================================================================
PROJECTS
===================================================================
1. Veloura – AI-Powered Digital Wardrobe Platform | GitHub (Sep 2026)
   - Built a full-stack digital wardrobe platform using React.js, Node.js, Express.js, and MongoDB, leveraging Gemini API for automated clothing analysis and personalized outfit recommendations.
   - Integrated LLM-powered attribute extraction to automatically identify garment categories, colors, patterns, materials, and other clothing metadata from uploaded images.
   - Implemented secure authentication using Clerk, cloud-based image storage with Cloudinary, and modular REST APIs for wardrobe management, personalized search, favorites, and outfit recommendations.

2. SecureVANET-AI: AI-Powered Intrusion Detection System for Vehicular Networks | GitHub (June 2026)
   - Engineered an end-to-end Intrusion Detection System (IDS) for Vehicular Ad-hoc Networks (VANETs), developing a pipeline to process 1.2B+ CAN bus messages through feature engineering, preprocessing, and sequence generation for multiclass attack detection.
   - Developed a custom Transformer-BiLSTM-Attention architecture in PyTorch, leveraging cross-dataset fine-tuning on multiple public CAN intrusion datasets to achieve up to 98% detection accuracy with improved generalization.
   - Built a production-ready full-stack application using React, FastAPI, and PostgreSQL, featuring live CAN bus monitoring, CSV-based traffic analysis, prediction history, confidence visualization, and an interactive SOC-style dashboard for real-time cybersecurity analytics.

===================================================================
TECHNICAL SKILLS
===================================================================
- Programming Languages: C++, Python, JavaScript
- Web Technologies: React.js, HTML, CSS, Node.js, Express.js, REST APIs
- AI & Generative AI: Machine Learning, Deep Learning, LLMs, Prompt Engineering, OpenAI API, Vercel AI SDK
- Databases: MySQL, MongoDB, PostgreSQL
- Tools & Platforms: Git, GitHub, Postman, AWS, Vercel
- Core CS Subjects: DSA, OOPS, DBMS, Operating Systems, Computer Networks

===================================================================
ACHIEVEMENTS
===================================================================
- Ranked in the Top 1% in Data Analytics with Python.
- Ranked in the Top 1% in Privacy and Security in Online Social Media.
- Solved 600+ Data Structures & Algorithms problems across LeetCode and GeeksforGeeks.

===================================================================
POSITION OF RESPONSIBILITY
===================================================================
- Class Representative — NSUT
  Represented student concerns and coordinated academic communication between students and faculty.
- Discipline In-Charge — St. John's Academy
  Maintained discipline and coordinated the smooth execution of school activities.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aditya_Jareda_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md animate-fade-up">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Toolbar Header */}
        <div className="px-6 py-4 bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary-600 text-white shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                ADITYA JAREDA — Resume
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Close Resume Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Authentic Resume Document Container (Paper style) */}
        <div className="p-4 sm:p-8 overflow-y-auto bg-slate-100 dark:bg-slate-950 flex-grow font-sans text-slate-800 dark:text-slate-200">
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-xl border border-slate-200 dark:border-slate-800 shadow-md space-y-6 text-sm">
            
            {/* Resume Header */}
            <div className="text-center space-y-2 border-b border-slate-200 dark:border-slate-800 pb-5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-slate-900 dark:text-white">
                ADITYA JAREDA
              </h1>
              
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                <span>+91-8745088048</span>
                <span>•</span>
                <a href="mailto:aditya.jareda.ug23@nsut.ac.in" className="text-primary-600 dark:text-primary-400 hover:underline">
                  aditya.jareda.ug23@nsut.ac.in
                </a>
                <span>•</span>
                <a href="https://www.linkedin.com/in/aditya-jareda-064811341/" target="_blank" rel="noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
                  LinkedIn
                </a>
                <span>•</span>
                <a href="https://leetcode.com/u/adityajareda4001/" target="_blank" rel="noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
                  LeetCode
                </a>
                <span>•</span>
                <a href="https://github.com/Aditya-112" target="_blank" rel="noreferrer" className="text-primary-600 dark:text-primary-400 hover:underline">
                  GitHub
                </a>
              </div>
            </div>

            {/* SECTION: EDUCATION */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                EDUCATION
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-300">
                      <th className="py-2 pr-4">Course</th>
                      <th className="py-2 pr-4">College / University</th>
                      <th className="py-2 pr-4 text-center">Year</th>
                      <th className="py-2 text-right">CGPA / %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">B.Tech (Computer Science and Engineering)</td>
                      <td className="py-2.5 pr-4">Netaji Subhas University of Technology</td>
                      <td className="py-2.5 pr-4 text-center font-mono">2023–2027</td>
                      <td className="py-2.5 text-right font-mono font-bold text-primary-600 dark:text-primary-400">7.70</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4">Board (Class XII)</td>
                      <td className="py-2.5 pr-4">St. John’s Academy</td>
                      <td className="py-2.5 pr-4 text-center font-mono">2022–2023</td>
                      <td className="py-2.5 text-right font-mono">76%</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4">Board (Class X)</td>
                      <td className="py-2.5 pr-4">St. John’s Academy</td>
                      <td className="py-2.5 pr-4 text-center font-mono">2020–2021</td>
                      <td className="py-2.5 text-right font-mono">80%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* SECTION: EXPERIENCE */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                EXPERIENCE
              </h2>

              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-baseline font-bold text-slate-900 dark:text-white">
                  <div>
                    <span>Software Engineer Intern</span>
                    <span className="font-normal text-slate-500"> | </span>
                    <span className="text-primary-600 dark:text-primary-400">LARC AI</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-500">June 2025</span>
                </div>

                <ul className="list-disc list-outside pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    Developed a <strong className="text-slate-900 dark:text-white">unified AI gateway</strong> integrating multiple LLM providers through a standardized API, abstracting provider-specific authentication, request/response formats, and integration logic.
                  </li>
                  <li>
                    Designed a <strong className="text-slate-900 dark:text-white">Transformer-based model router</strong> to select suitable LLMs based on request characteristics and model capabilities.
                  </li>
                  <li>
                    Engineered reusable <strong className="text-slate-900 dark:text-white">frontend components</strong> and backend APIs for model management, enabling real-time AI response streaming and seamless model interactions.
                  </li>
                </ul>
              </div>
            </div>

            {/* SECTION: PROJECTS */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                PROJECTS
              </h2>

              {/* Project 1 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-baseline font-bold text-slate-900 dark:text-white">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>Veloura – AI-Powered Digital Wardrobe Platform</span>
                    <span className="font-normal text-slate-500">|</span>
                    <a href="https://github.com/Aditya-112/Veloura-" target="_blank" rel="noreferrer" className="text-xs text-primary-600 dark:text-primary-400 underline font-mono">
                      GitHub
                    </a>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-500">Sep 2026</span>
                </div>

                <ul className="list-disc list-outside pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    Built a full-stack digital wardrobe platform using <strong className="text-slate-900 dark:text-white">React.js, Node.js, Express.js, and MongoDB</strong>, leveraging <strong className="text-slate-900 dark:text-white">Gemini API</strong> for automated clothing analysis and personalized outfit recommendations.
                  </li>
                  <li>
                    Integrated <strong className="text-slate-900 dark:text-white">LLM-powered attribute extraction</strong> to automatically identify garment categories, colors, patterns, materials, and other clothing metadata from uploaded images.
                  </li>
                  <li>
                    Implemented secure authentication using <strong className="text-slate-900 dark:text-white">Clerk</strong>, cloud-based image storage with <strong className="text-slate-900 dark:text-white">Cloudinary</strong>, and modular REST APIs for wardrobe management, personalized search, favorites, and outfit recommendations.
                  </li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row justify-between sm:items-baseline font-bold text-slate-900 dark:text-white">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>SecureVANET-AI: AI-Powered Intrusion Detection System for Vehicular Networks</span>
                    <span className="font-normal text-slate-500">|</span>
                    <a href="https://github.com/Aditya-112/SecureVANET-AI" target="_blank" rel="noreferrer" className="text-xs text-primary-600 dark:text-primary-400 underline font-mono">
                      GitHub
                    </a>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-500">June 2026</span>
                </div>

                <ul className="list-disc list-outside pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    Engineered an end-to-end <strong className="text-slate-900 dark:text-white">Intrusion Detection System (IDS)</strong> for Vehicular Ad-hoc Networks (VANETs), developing a pipeline to process <strong className="text-slate-900 dark:text-white">1.2B+ CAN bus messages</strong> through feature engineering, preprocessing, and sequence generation for multiclass attack detection.
                  </li>
                  <li>
                    Developed a custom <strong className="text-slate-900 dark:text-white">Transformer-BiLSTM-Attention</strong> architecture in PyTorch, leveraging cross-dataset fine-tuning on multiple public CAN intrusion datasets to achieve up to <strong className="text-slate-900 dark:text-white">98% detection accuracy</strong> with improved generalization.
                  </li>
                  <li>
                    Built a production-ready full-stack application using <strong className="text-slate-900 dark:text-white">React, FastAPI, and PostgreSQL</strong>, featuring live CAN bus monitoring, CSV-based traffic analysis, prediction history, confidence visualization, and an interactive SOC-style dashboard for real-time cybersecurity analytics.
                  </li>
                </ul>
              </div>
            </div>

            {/* SECTION: TECHNICAL SKILLS */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                TECHNICAL SKILLS
              </h2>

              <ul className="list-disc list-outside pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li><strong className="text-slate-900 dark:text-white">Programming Languages:</strong> C++, Python, JavaScript</li>
                <li><strong className="text-slate-900 dark:text-white">Web Technologies:</strong> React.js, HTML, CSS, Node.js, Express.js, REST APIs</li>
                <li><strong className="text-slate-900 dark:text-white">AI &amp; Generative AI:</strong> Machine Learning, Deep Learning, LLMs, Prompt Engineering, OpenAI API, Vercel AI SDK</li>
                <li><strong className="text-slate-900 dark:text-white">Databases:</strong> MySQL, MongoDB, PostgreSQL</li>
                <li><strong className="text-slate-900 dark:text-white">Tools &amp; Platforms:</strong> Git, GitHub, Postman, AWS, Vercel</li>
                <li><strong className="text-slate-900 dark:text-white">Core CS Subjects:</strong> DSA, OOPS, DBMS, Operating Systems, Computer Networks</li>
              </ul>
            </div>

            {/* SECTION: ACHIEVEMENTS */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                ACHIEVEMENTS
              </h2>

              <ul className="list-disc list-outside pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li>
                  Ranked in the <strong className="text-slate-900 dark:text-white">Top 1%</strong> in <strong className="text-slate-900 dark:text-white">Data Analytics with Python</strong>.
                </li>
                <li>
                  Ranked in the <strong className="text-slate-900 dark:text-white">Top 1%</strong> in <strong className="text-slate-900 dark:text-white">Privacy and Security in Online Social Media</strong>.
                </li>
                <li>
                  Solved <strong className="text-slate-900 dark:text-white">600+ Data Structures &amp; Algorithms</strong> problems across <strong className="text-slate-900 dark:text-white">LeetCode</strong> and <strong className="text-slate-900 dark:text-white">GeeksforGeeks</strong>.
                </li>
              </ul>
            </div>

            {/* SECTION: POSITION OF RESPONSIBILITY */}
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b-2 border-slate-300 dark:border-slate-700 pb-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-sm">
                POSITION OF RESPONSIBILITY
              </h2>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                      <strong className="text-slate-900 dark:text-white">Class Representative</strong>
                    </div>
                    <span className="font-medium text-slate-600 dark:text-slate-400">NSUT</span>
                  </div>
                  <p className="pl-3.5 text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Represented student concerns and coordinated academic communication between students and faculty.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                      <strong className="text-slate-900 dark:text-white">Discipline In-Charge</strong>
                    </div>
                    <span className="font-medium text-slate-600 dark:text-slate-400">St. John’s Academy</span>
                  </div>
                  <p className="pl-3.5 text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Maintained discipline and coordinated the smooth execution of school activities.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-end">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
