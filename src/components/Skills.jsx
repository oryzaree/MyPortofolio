import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';
import { Code2, Globe, Wrench, Users } from 'lucide-react';
import SkillIcon from './SkillIcon';

const categoryIcons = {
  "Programming": <Code2 size={20} />,
  "Web Development": <Globe size={20} />,
  "Platforms & Tools": <Wrench size={20} />,
  "Soft Skills": <Users size={20} />
};

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical arsenal and professional capabilities developed through academic coursework and personal projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skills.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-8 shadow-[0_0_32px_2px_rgba(37,99,235,0.10)] dark:shadow-[0_0_38px_4px_rgba(37,99,235,0.16)] hover:shadow-[0_0_40px_4px_rgba(37,99,235,0.15)] dark:hover:shadow-[0_0_46px_6px_rgba(59,130,246,0.22)] transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                  {categoryIcons[category.category]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.category}</h3>
              </div>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="inline-flex items-center gap-2.5 px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary-400 dark:hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-400 transition-all hover:-translate-y-0.5 cursor-default"
                  >
                    <SkillIcon icon={skill.icon} className="w-5 h-5 shrink-0" />
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
