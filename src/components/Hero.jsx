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
              <a href="https://github.com/ReinaldOryza" target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" aria-label="GitHub">
                <Github size={24} />
              </a>
              <a href="mailto:reynaldoryza@gmail.com" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" aria-label="Email">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          {/* Visual Element: Studio Portrait (Reference Style) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="relative mx-auto w-full max-w-[440px] lg:max-w-[480px] pt-4"
          >
            {/* Subtle Outer Architectural Border Frame */}
            <div className="pointer-events-none absolute -inset-4 sm:-inset-5 top-10 rounded-2xl border border-slate-200/80 dark:border-white/[0.06]" />

            {/* Portrait Stage Container */}
            <div className="relative h-[430px] sm:h-[490px] w-full">
              {/* Top-left subtle diagonal hatched circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-10 sm:left-14 w-14 h-14 rounded-full opacity-25 dark:opacity-40 z-0"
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
                className="pointer-events-none absolute top-6 right-2 sm:right-4 w-7 h-7 text-primary-500 dark:text-primary-400 z-20 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                fill="currentColor"
              >
                <path d={SPARKLE_PATH} />
              </motion.svg>

              {/* Inner Dark Studio Backdrop Card (head rises above top edge) */}
              <div className="absolute inset-x-0 bottom-0 top-16 sm:top-20 rounded-2xl bg-slate-900 dark:bg-[#141620] border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden">
                {/* Soft studio backlight so black shirt separates cleanly */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, rgba(59, 130, 246, 0.24) 0%, rgba(99, 102, 241, 0.10) 42%, rgba(15, 23, 42, 0) 74%)',
                  }}
                />
                {/* Subtle grid texture inside card */}
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.06]" />
              </div>

              {/* Portrait Cutout Layer (clips cleanly at bottom of card while allowing head to pop above) */}
              <div className="absolute inset-0 rounded-b-2xl overflow-hidden flex items-end justify-center z-10 pointer-events-none">
                <img
                  src={profileImg}
                  alt="Reinald Oryza"
                  className="h-[112%] w-auto max-w-none object-contain object-bottom translate-y-[4%] select-none drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)]"
                />
                {/* Subtle bottom edge blend */}
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/60 to-transparent" />
              </div>

              {/* Bottom-left vibrant diagonal hatched circle */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-12 left-3 sm:left-6 w-11 h-11 rounded-full text-primary-500 z-20 opacity-90"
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
