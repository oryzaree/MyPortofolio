import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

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
          
          {/* Visual Element: Code Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#0d1117] border border-slate-800 shadow-2xl">
              {/* Window Header */}
              <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="mx-auto text-xs text-slate-400 font-mono">developer.js</div>
              </div>
              
              {/* Code Content */}
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300">
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">1</span>
                  <span><span className="text-purple-400">const</span> developer <span className="text-purple-400">=</span> <span className="text-blue-400">{`{`}</span></span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">2</span>
                  <span className="pl-4">name: <span className="text-green-400">'Reinald Oryza Apriancahya'</span>,</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">3</span>
                  <span className="pl-4">role: <span className="text-green-400">'Full-Stack Developer'</span>,</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">4</span>
                  <span className="pl-4">focus: [<span className="text-green-400">'Web Apps'</span>, <span className="text-green-400">'APIs'</span>, <span className="text-green-400">'Databases'</span>],</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">5</span>
                  <span className="pl-4">learning: <span className="text-green-400">'Always'</span></span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">6</span>
                  <span><span className="text-blue-400">{`}`}</span>;</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">7</span>
                  <span></span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">8</span>
                  <span><span className="text-purple-400">export</span> <span className="text-purple-400">default</span> developer;</span>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                JS
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">JavaScript</p>
                <p className="text-xs text-slate-500">Core Skill</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-bold">
                Re
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">React</p>
                <p className="text-xs text-slate-500">Framework</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
