import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Copy, Check, MapPin, ExternalLink } from 'lucide-react';

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('aditya.jareda.ug23@nsut.ac.in');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+918745088048');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary-600 dark:text-primary-400 font-bold">
            06. Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's build something together.
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Whether you have a project idea, internship opportunity, or just want to chat tech — my inbox and phone are always open.
          </p>
        </div>

        {/* Centered Direct Contact Grid */}
        <div className="max-w-3xl mx-auto space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Email Card */}
            <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle flex flex-col justify-between space-y-4 group">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-mono font-semibold"
                  title="Copy Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  Email Address
                </div>
                <a
                  href="mailto:aditya.jareda.ug23@nsut.ac.in"
                  className="text-base font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors break-all"
                >
                  aditya.jareda.ug23@nsut.ac.in
                </a>
              </div>

              <a
                href="mailto:aditya.jareda.ug23@nsut.ac.in"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm"
              >
                <span>Send Email</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Phone Card */}
            <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle flex flex-col justify-between space-y-4 group">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-mono font-semibold"
                  title="Copy Phone"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  Phone / Mobile
                </div>
                <a
                  href="tel:+918745088048"
                  className="text-base font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  +91-8745088048
                </a>
              </div>

              <a
                href="tel:+918745088048"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <span>Call Directly</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Social Links & Profiles */}
          <div className="bg-white dark:bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle space-y-4">
            <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
              Social Profiles & Online Repositories
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://github.com/Aditya-112"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 transition-all font-medium text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href="https://leetcode.com/u/adityajareda4001/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 transition-all font-medium text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-xs">LC</span>
                  <span>LeetCode</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-jareda-064811341/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 transition-all font-medium text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Location Note */}
          <div className="p-4 rounded-2xl bg-primary-50/60 dark:bg-slate-900/60 border border-primary-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2 text-center">
            <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
            <span>Based in New Delhi, India • Open to local, hybrid, & remote opportunities</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
