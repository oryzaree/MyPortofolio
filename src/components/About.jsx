import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Terminal, Brain } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-6">
              Driven by curiosity, fueled by code.
            </h3>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I am an Informatics student at UPN "Veteran" Jawa Timur with a current GPA of 3.82/4.00. My academic journey has instilled in me a deep appreciation for logical problem-solving and software architecture.
              </p>
              <p>
                I have hands-on experience in full-stack web development, ranging from building responsive user interfaces using HTML, CSS, and JavaScript, to handling backend logic and database integration using PHP and modern frameworks.
              </p>
              <p>
                I am accustomed to learning independently, rapidly adapting to new technologies, and resolving technical challenges systematically. My goal is to build web applications that are not only functional but also deliver exceptional user experiences.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {/* Highlight Cards */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-xl flex items-center justify-center mb-4">
                <BookOpen size={24} />
              </div>
              <h4 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">3.82</h4>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">GPA / 4.00</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-4">
                <Code size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Informatics</h4>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Field of Study</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mb-4">
                <Terminal size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Full-Stack</h4>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Focus Area</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mb-4">
                <Brain size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">UPN "Veteran"</h4>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Jawa Timur</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
