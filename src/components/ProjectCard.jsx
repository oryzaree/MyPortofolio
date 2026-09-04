import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
    >
      {/* Project Image Placeholder */}
      <div className="h-48 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
        {/* Placeholder if no image */}
        <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-600 font-medium">
          {project.image ? (
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            'Project Screenshot'
          )}
        </div>
        
        {/* Quick Links Overlay */}
        <div className="absolute bottom-4 right-4 z-20 flex gap-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-colors shadow-lg">
              <Github size={18} />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-colors shadow-lg">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            {Array.isArray(project.category) ? project.category.join(' / ') : project.category}
          </p>
          <span className="text-xs text-slate-500 dark:text-slate-400">{project.date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3 flex-grow whitespace-pre-line">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto flex justify-between items-center">
          <Link to={`/project/${project.id}`} className="text-sm font-semibold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:gap-2 transition-all">
            View Details
            <ArrowRight size={16} />
          </Link>
          <p className="text-xs text-slate-400 dark:text-slate-500">{project.type}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
