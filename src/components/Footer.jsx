import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-10 mt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <a href="#home" className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white relative group mb-2">
            Reinald<span className="text-primary-600 dark:text-primary-400">Oryza</span>
          </a>
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-left">
            Informatics Student & Full-Stack Developer
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="https://linkedin.com/in/reinald-oryza-38a187405" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="https://github.com/ReinaldOryza" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="mailto:reynaldoryza@gmail.com" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
        
      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {currentYear} Reinald Oryza Apriancahya. All rights reserved.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
          Built with <Heart size={14} className="text-red-500 fill-current" /> and React.js
        </p>
      </div>
    </footer>
  );
};

export default Footer;
