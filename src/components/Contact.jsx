import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, Copy, Check, MessageSquare, MapPin, Loader2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [serverErrorMessage, setServerErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setServerErrorMessage('');

    // Silent honeypot check for bots
    if (formData.botcheck) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `New portfolio message from ${formData.name.trim()}`,
          from_name: 'Portfolio Website',
          replyto: formData.email.trim(),
          botcheck: formData.botcheck
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '', botcheck: '' });
        setErrors({});
      } else {
        setSubmitStatus('error');
        setServerErrorMessage(data.message || "Something went wrong. Please email me directly at adityajareda4001@gmail.com");
      }
    } catch (error) {
      setSubmitStatus('error');
      setServerErrorMessage("Something went wrong. Please email me directly at adityajareda4001@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('adityajareda4001@gmail.com');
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
            Whether you have a project idea, internship opportunity, or just want to chat tech — my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Contact Details & Quick Links (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <a
                  href="mailto:adityajareda4001@gmail.com"
                  className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <div>
                  <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                    Email Address
                  </div>
                  <a
                    href="mailto:adityajareda4001@gmail.com"
                    className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    adityajareda4001@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <a
                  href="tel:+918745088048"
                  className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 group-hover:scale-105 transition-transform"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <div>
                  <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                    Phone / Mobile
                  </div>
                  <a
                    href="tel:+918745088048"
                    className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    +91-8745088048
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-lg text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Channels */}
            <div className="bg-white dark:bg-slate-900/80 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle space-y-4">
              <div className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">
                Social Profiles & Code repositories
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/Aditya-112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 transition-all font-medium text-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/aditya-jareda-064811341/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-300 transition-all font-medium text-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Location Note */}
            <div className="p-4 rounded-xl bg-primary-50/50 dark:bg-slate-900/50 border border-primary-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
              <span>Based in New Delhi, India • Open to local, hybrid, & remote opportunities</span>
            </div>

          </div>

          {/* Right Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span>Send Me a Message</span>
            </h4>

            {submitStatus === 'success' && (
              <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center space-y-2 mb-6 animate-fade-up">
                <div className="inline-flex p-3 rounded-full bg-emerald-500 text-white mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
                  Message Sent Successfully!
                </h5>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  Thanks! Your message has been sent. I'll reply soon.
                </p>
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 underline hover:text-emerald-800"
                >
                  Send another message
                </button>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-sm flex items-start gap-3 mb-6 animate-fade-up">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold mb-0.5">Submission Error</div>
                  <p className="text-xs text-red-700 dark:text-red-300">
                    {serverErrorMessage || "Something went wrong. Please email me directly at adityajareda4001@gmail.com"}
                  </p>
                  <a
                    href="mailto:adityajareda4001@gmail.com"
                    className="inline-block mt-2 text-xs font-semibold text-red-800 dark:text-red-300 underline"
                  >
                    Send Email via Mail App
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              {/* Hidden Botcheck Honeypot Field */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: 'none' }}
                value={formData.botcheck}
                onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked ? 'true' : '' })}
              />

              {/* Name Field */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Connor"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all text-sm ${
                    errors.name
                      ? 'border-red-500 focus:ring-red-500/40'
                      : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Your Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. sarah@example.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all text-sm ${
                    errors.email
                      ? 'border-red-500 focus:ring-red-500/40'
                      : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project, idea, or role (minimum 10 characters)..."
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all text-sm resize-none ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-500/40'
                      : 'border-slate-200 dark:border-slate-700 focus:ring-primary-500/50 focus:border-primary-500'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 active:bg-primary-800 shadow-md shadow-primary-500/20 hover:shadow-lg transition-all duration-200 ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
