import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/education';
import { MapPin, Calendar } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Decorative side accent */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary-500"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {edu.logo && (
                    <img
                      src={edu.logo}
                      alt={`Logo ${edu.institution}`}
                      className="w-14 h-14 object-contain shrink-0 select-none"
                    />
                  )}
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{edu.institution}</h3>
                    <p className="text-lg text-primary-600 dark:text-primary-400 font-medium">{edu.degree}</p>
                  </div>
                </div>
                
                {edu.gpa && (
                  <div className="bg-primary-50 dark:bg-primary-900/20 px-4 py-2 rounded-lg border border-primary-100 dark:border-primary-800/50">
                    <p className="text-sm text-primary-700 dark:text-primary-300 font-semibold">GPA</p>
                    <p className="text-xl font-bold text-primary-700 dark:text-primary-300">{edu.gpa}</p>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <Calendar size={16} />
                  <span>{edu.date}</span>
                </div>
                <div className="hidden sm:block text-slate-300 dark:text-slate-600">•</div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <MapPin size={16} />
                  <span>{edu.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
