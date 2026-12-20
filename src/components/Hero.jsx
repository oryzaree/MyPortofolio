import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import profileImg from '../assets/profile.png';

const SPARKLE_PATH = 'M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-400/20 dark:bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-3xl" />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.05]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block mb-4 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium"
            >
              Building the Future
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600 dark:from-primary-400 dark:to-blue-400">Reinald Oryza</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 mb-6">
              Informatics Student & Aspiring Full-Stack Developer
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed max-w-xl">
              I am an Informatics student at UPN 'Veteran' Jawa Timur with a strong interest in full-stack web development, database applications, API integration, and emerging technologies.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30">
                View My Projects
                <ArrowRight size={18} />
              </a>

              <a href="/CV_REINALD_ORYZA_APRIANCAHYA.pdf" download className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                Download CV
                <Download size={18} />
              </a>
            </div>

            <div className="flex items-center gap-5">
              <a href="https://linkedin.com/in/reinald-oryza-38a187405" target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com/oryzaree" target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" aria-label="GitHub">
                <Github size={24} />
              </a>
              <a href="mailto:reynaldoryza@gmail.com" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" aria-label="Email">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          {/* Visual Element: Pop-Out Circular Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="relative mx-auto flex items-center justify-center pt-16 pb-6 sm:pt-20"
          >
            {/* Circular Stage Container (1:1 aspect ratio) */}
            <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[420px] lg:h-[420px]">
              {/* Soft Ambient Aura Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-primary-600/25 via-blue-500/15 to-indigo-500/25 blur-3xl"
              />

              {/* Outer Dashed Orbital Ring (passes behind pop-out head) */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
                className="pointer-events-none absolute -inset-4 sm:-inset-5 rounded-full border border-dashed border-primary-500/30 dark:border-primary-400/25 z-0"
              >
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-primary-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                <span className="absolute bottom-6 left-6 w-2 h-2 rounded-full bg-blue-400/80" />
              </motion.div>

              {/* Subtle Secondary Thin Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full border border-slate-300/60 dark:border-white/[0.08] z-0"
              />

              {/* Top-left subtle diagonal hatched circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-2 sm:left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full text-slate-400 dark:text-slate-300 opacity-30 dark:opacity-35 z-0"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, transparent, transparent 4px, currentColor 4px, currentColor 5.5px)',
                }}
              />

              {/* Top-right 4-point accent star */}
              <motion.svg
                aria-hidden="true"
                animate={{ scale: [1, 1.15, 1], rotate: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                viewBox="0 0 24 24"
                className="pointer-events-none absolute top-0 right-1 sm:top-2 sm:right-2 w-7 h-7 text-primary-500 dark:text-primary-400 z-20 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                fill="currentColor"
              >
                <path d={SPARKLE_PATH} />
              </motion.svg>

              {/* Gradient Rim Frame + Circular Studio Backdrop */}
              <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-primary-500/80 via-blue-400/35 to-indigo-500/80 shadow-2xl shadow-primary-950/30 z-0">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900 dark:bg-[#121521] ring-1 ring-inset ring-white/10">
                  {/* Soft studio backlight so black shirt separates cleanly */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 42%, rgba(59, 130, 246, 0.30) 0%, rgba(99, 102, 241, 0.14) 48%, rgba(15, 23, 42, 0.92) 86%)',
                    }}
                  />
                  {/* Subtle grid texture inside circle */}
                  <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.07]" />
                </div>
              </div>

              {/* Pop-Out Portrait Layer: unclipped at top so head rises out of circle, semicircle-clipped at bottom */}
              <div className="pointer-events-none absolute left-[3px] right-[3px] bottom-[3px] top-[-24%] rounded-b-full overflow-hidden flex items-end justify-center z-10">
                <img
                  src={profileImg}
                  alt="Reinald Oryza"
                  className="h-[120%] w-auto max-w-none object-contain object-bottom translate-y-[12%] select-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
                />
                {/* Subtle bottom vignette curved inside the circle */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
              </div>

              {/* Bottom-left vibrant diagonal hatched circle */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-4 left-1 sm:bottom-6 sm:left-2 w-10 h-10 sm:w-11 sm:h-11 rounded-full text-primary-500 z-20 opacity-90"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, transparent, transparent 3px, currentColor 3px, currentColor 5px)',
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
