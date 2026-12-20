import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Terminal, GraduationCap } from 'lucide-react';
import upnJatimLogo from '../assets/upn-jatim.png';

const profileHighlights = [
  {
    icon: Code,
    label: 'Field of Study',
    value: 'Informatics',
    accent: 'text-blue-600 dark:text-blue-400',
  },
  {
    icon: Terminal,
    label: 'Focus Area',
    value: 'Full-Stack Web Development',
    accent: 'text-primary-600 dark:text-primary-400',
  },
  {
    icon: GraduationCap,
    logo: upnJatimLogo,
    logoAlt: 'Logo UPN Veteran Jawa Timur',
    label: 'Institution',
    value: 'UPN "Veteran" Jawa Timur',
    subValue: 'Surabaya, East Java',
    accent: 'text-indigo-600 dark:text-indigo-400',
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden"
    >
      {/* Subtle ambient background accent */}
      <div className="pointer-events-none absolute -top-24 right-0 w-80 h-80 bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6 leading-snug">
              Driven by curiosity,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500 dark:from-primary-400 dark:to-blue-400">
                fueled by code.
              </span>
            </h3>

            <div className="space-y-5 text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
              <p className="border-l-2 border-primary-500/60 pl-5 text-slate-700 dark:text-slate-300">
                I am an Informatics student at UPN &ldquo;Veteran&rdquo; Jawa Timur with a current GPA of 3.85/4.00. My academic journey has instilled in me a deep appreciation for logical problem-solving and software architecture.
              </p>
              <p>
                I have hands-on experience in full-stack web development, ranging from building responsive user interfaces using HTML, CSS, and JavaScript, to handling backend logic and database integration using PHP and modern frameworks.
              </p>
              <p>
                I am accustomed to learning independently, rapidly adapting to new technologies, and resolving technical challenges systematically. My goal is to build web applications that are not only functional but also deliver exceptional user experiences.
              </p>
            </div>
          </motion.div>

          {/* Box-Free Typographic Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5"
          >
            {/* Featured Metric (No Box) */}
            <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                  <BookOpen size={15} />
                  Academic Standing
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Scale 4.00
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-500 dark:from-primary-400 dark:to-blue-400">
                  3.85
                </span>
                <span className="text-lg font-medium text-slate-400 dark:text-slate-500">
                  / 4.00 GPA
                </span>
              </div>

              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '96.25%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-primary-600 to-blue-500 dark:from-primary-400 dark:to-blue-400 rounded-full"
                />
              </div>
            </div>

            {/* Clean Hairline List */}
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {profileHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group py-5 flex items-start gap-4 transition-colors"
                  >
                    <div
                      className={`mt-0.5 shrink-0 ${item.accent} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        {item.label}
                      </p>
                      <div className={item.logo ? 'flex items-center gap-3 mt-1.5' : ''}>
                        {item.logo && (
                          <img
                            src={item.logo}
                            alt={item.logoAlt}
                            className="w-10 h-10 object-contain shrink-0 select-none"
                          />
                        )}
                        <div>
                          <p className="text-base md:text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {item.value}
                          </p>
                          {item.subValue && (
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                              {item.subValue}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
