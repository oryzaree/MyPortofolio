import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../data/experience';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Training & Experience</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-0 md:pl-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="mb-12 relative pl-8 md:pl-0"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] md:left-1/2 md:-ml-4 top-0 w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 border-4 border-white dark:border-slate-950 flex items-center justify-center text-primary-600 dark:text-primary-400 z-10 shadow-sm">
                  <Briefcase size={14} />
                </div>

                <div className="md:grid md:grid-cols-2 gap-8 items-start">
                  {/* Left Side (Date & Meta) */}
                  <div className="md:pl-8 md:pr-10 mb-4 md:mb-0">
                    <div className="flex items-start gap-4">
                      {exp.logo && (
                        <div className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700/80 shadow-sm flex items-center justify-center mt-0.5 ${exp.logoBg || 'bg-white p-1.5'}`}>
                          <img
                            src={exp.logo}
                            alt={exp.organization}
                            className="w-full h-full object-contain select-none"
                          />
                        </div>
                      )}
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-0.5">{exp.title}</h3>
                        <p className="text-primary-600 dark:text-primary-400 font-medium text-sm mb-2">
                          {exp.organization}
                        </p>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                          <Calendar size={16} />
                          <span>{exp.date}</span>
                        </div>
                        {exp.mode && (
                          <div className="mt-2 text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 inline-block px-2 py-1 rounded">
                            {exp.mode}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side (Content) */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow md:ml-6">
                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-primary-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-600 dark:text-slate-400 text-sm">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {exp.badges && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {exp.badges.map((badge, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-700">
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
