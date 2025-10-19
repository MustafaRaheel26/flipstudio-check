// src/pages/ProjectsPage.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import AdvancedFooter from '../components/AdvancedFooter';
import './ProjectsPage.css';

// Import project images from assets
import project1 from '../assets/Projects-1.jpeg';
import project2 from '../assets/Projects-2.jpeg';
import project3 from '../assets/Projects-3.jpeg';
import project4 from '../assets/Projects-4.jpeg';
import project5 from '../assets/Projects-5.jpeg';
import project6 from '../assets/Projects-6.jpeg';
import project7 from '../assets/Projects-7.jpeg';
import project8 from '../assets/Projects-8.jpeg';

// Dynamic project data
const PROJECTS_DATA = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    category: 'development',
    description: 'A modern e-commerce solution with advanced filtering and seamless checkout experience.',
    image: project1,
    featured: true,
    tags: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: 'project-2',
    title: 'Brand Identity',
    category: 'design',
    description: 'Complete brand overhaul for a tech startup including logo and visual identity system.',
    image: project2,
    featured: true,
    tags: ['Branding', 'Illustration', 'Typography']
  },
  {
    id: 'project-3',
    title: 'Mobile App UI',
    category: 'design',
    description: 'User interface design for a fitness tracking mobile application.',
    image: project3,
    featured: false,
    tags: ['UI/UX', 'Figma', 'Prototyping']
  },
  {
    id: 'project-4',
    title: 'CMS Development',
    category: 'development',
    description: 'Custom content management system with drag-and-drop functionality.',
    image: project4,
    featured: true,
    tags: ['Vue.js', 'PHP', 'MySQL']
  },
  {
    id: 'project-5',
    title: 'Motion Graphics',
    category: 'motion',
    description: 'Animated explainer video and motion graphics for product launch.',
    image: project5,
    featured: false,
    tags: ['After Effects', 'Animation', 'Video']
  },
  {
    id: 'project-6',
    title: 'Web Application',
    category: 'development',
    description: 'Real-time collaborative tool for remote teams with video integration.',
    image: project6,
    featured: true,
    tags: ['React', 'WebRTC', 'Socket.io']
  },
  {
    id: 'project-7',
    title: 'Product Design',
    category: 'design',
    description: 'End-to-end product design for a SaaS platform.',
    image: project7,
    featured: true,
    tags: ['Product Strategy', 'UX Research', 'UI Design']
  },
  {
    id: 'project-8',
    title: 'Digital Marketing',
    category: 'strategy',
    description: 'Comprehensive digital marketing campaign with analytics.',
    image: project8,
    featured: false,
    tags: ['SEO', 'Content Strategy', 'Analytics']
  }
];

const ProjectsPage = () => {
  const [filter, setFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState(PROJECTS_DATA);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredProjects(PROJECTS_DATA);
    } else {
      setFilteredProjects(PROJECTS_DATA.filter(project => project.category === filter));
    }
  }, [filter]);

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="projects-page">
      <section className="projects-hero">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Projects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Explore our portfolio of innovative digital solutions and creative designs
        </motion.p>
      </section>

      <section className="projects-grid-section">
        <motion.div 
          className="projects-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {['all', 'design', 'development', 'motion', 'strategy'].map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="projects-grid-advanced"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none' }}>
                  <div className="project-card-advanced">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="project-image"
                    />
                    <div className="project-overlay-advanced">
                      <div className="project-category">
                        {project.category.toUpperCase()}
                      </div>
                      <h3 className="project-title-advanced">{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AdvancedFooter />
    </div>
  );
};

export default ProjectsPage;