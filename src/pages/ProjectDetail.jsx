import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, Target, Wrench, AlertCircle, CheckCircle2 } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { projects } from '../data/projects';
import SkillIcon from '../components/SkillIcon';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const project = projects.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 text-slate-900 dark:text-white">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button onClick={() => navigate('/')} className="px-6 py-3 bg-primary-600 text-white rounded-lg flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-12 bg-white dark:bg-slate-950"
    >
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        
        {/* Navigation */}
        <Link to="/#projects" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors mb-8 font-medium">
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
              {Array.isArray(project.category) ? project.category.join(' / ') : project.category}
            </span>
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
              <Calendar size={16} />
              {project.date}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            {project.title}
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 whitespace-pre-line">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors shadow-md shadow-primary-600/20">
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg font-medium flex items-center gap-2 transition-colors">
                <Github size={18} /> View Source
              </a>
            )}
          </div>
        </div>

        {/* Project Hero Image */}
        <div className="rounded-2xl overflow-hidden mb-16 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video flex items-center justify-center relative group shadow-lg">
           {project.image ? (
             <img 
               src={project.image} 
               alt={`${project.title} Hero`} 
               className="w-full h-full object-cover"
             />
           ) : (
             <span className="text-slate-500">Project Screenshot Placeholder</span>
           )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Left Column (Content) */}
          <div className="md:col-span-2 space-y-12">
            
            {project.problem && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <AlertCircle className="text-amber-500" />
                  The Problem
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.problem}
                </p>
              </section>
            )}

            {project.solution && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Target className="text-primary-500" />
                  The Solution
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}

            {project.features && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <CheckCircle2 size={20} className="text-primary-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            
            {project.challenges && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Challenges & Result
                </h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p><strong className="text-slate-900 dark:text-white">Challenges:</strong> {project.challenges}</p>
                  <p><strong className="text-slate-900 dark:text-white">Result:</strong> {project.result}</p>
                </div>
              </section>
            )}

          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-8">
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Wrench size={20} className="text-primary-500" />
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    <SkillIcon icon={tech} className="w-4 h-4 shrink-0" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Project Type</h3>
              <p className="text-slate-600 dark:text-slate-400">{project.type}</p>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
