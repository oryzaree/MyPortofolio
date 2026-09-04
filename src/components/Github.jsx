import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, BookOpen } from 'lucide-react';
import { FaGithub as GithubIcon } from 'react-icons/fa';

const Github = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Replace with actual GitHub username provided by user later
  const GITHUB_USERNAME = "ReinaldOryza"; 

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`);
        if (response.ok) {
          const data = await response.json();
          setRepos(data);
        } else {
          // Fallback data if API fails or rate limited
          throw new Error("Failed to fetch");
        }
      } catch (error) {
        setRepos([
          {
            id: 1,
            name: "inventory-management-pulse",
            description: "Self-contained inventory tracking system tailored for small enterprises.",
            language: "JavaScript",
            stargazers_count: 5,
            forks_count: 2,
            html_url: "#"
          },
          {
            id: 2,
            name: "coffee-shop-ui",
            description: "Modern and responsive coffee shop website interface.",
            language: "HTML",
            stargazers_count: 3,
            forks_count: 1,
            html_url: "#"
          },
          {
            id: 3,
            name: "personal-portfolio",
            description: "My personal developer portfolio built with React and Tailwind CSS.",
            language: "JavaScript",
            stargazers_count: 1,
            forks_count: 0,
            html_url: "#"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4 text-slate-900 dark:text-white">
            <GithubIcon size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured on GitHub</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Check out some of my recent open-source work and coding experiments.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {repos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all flex flex-col h-full"
              >
                <div className="flex items-start gap-3 mb-4">
                  <BookOpen size={20} className="text-slate-500 mt-1 flex-shrink-0" />
                  <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-lg font-semibold text-primary-600 dark:text-primary-400 hover:underline break-words line-clamp-1">
                    {repo.name}
                  </a>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow line-clamp-3">
                  {repo.description || "No description provided."}
                </p>
                
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    {repo.language && (
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary-500"></span>
                        {repo.language}
                      </div>
                    )}
                    <div className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                      <Star size={14} />
                      {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                      <GitFork size={14} />
                      {repo.forks_count}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Github;
