// src/pages/ProjectDetail.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import AdvancedFooter from '../components/AdvancedFooter';
import './ProjectDetail.css';

// Import project images from assets
import project1 from '../assets/Projects-1.jpeg';
import project2 from '../assets/Projects-2.jpeg';
import project3 from '../assets/Projects-3.jpeg';
import project4 from '../assets/Projects-4.jpeg';
import project5 from '../assets/Projects-5.jpeg';
import project6 from '../assets/Projects-6.jpeg';
import project7 from '../assets/Projects-7.jpeg';
import project8 from '../assets/Projects-8.jpeg';

// Extended project data with detailed information
const PROJECTS_DETAILED = {
  'project-1': {
    id: 'project-1',
    title: 'E-commerce Platform',
    category: 'development',
    description: 'A modern e-commerce solution with advanced filtering and seamless checkout experience.',
    fullDescription: 'We developed a comprehensive e-commerce platform that revolutionized online shopping for our client. The platform features advanced product filtering, real-time inventory management, and a seamless checkout process that reduced cart abandonment by 40%.',
    challenge: 'The client needed a scalable solution that could handle high traffic volumes while providing an intuitive user experience across all devices.',
    solution: 'We built a React-based frontend with Node.js backend, implementing microservices architecture for scalability and performance.',
    image: project1,
    images: [
      project1,
      project2,
      project3
    ],
    featured: true,
    tags: ['React', 'Node.js', 'MongoDB', 'AWS', 'Stripe'],
    year: '2024',
    client: 'Fashion Retail Co.',
    duration: '6 months'
  },
  'project-2': {
    id: 'project-2',
    title: 'Brand Identity',
    category: 'design',
    description: 'Complete brand overhaul for a tech startup including logo and visual identity system.',
    fullDescription: 'We created a comprehensive brand identity system that positioned our client as an industry leader. The project included logo design, color palette, typography system, and brand guidelines.',
    challenge: 'The startup needed to establish a strong brand presence in a competitive market while maintaining flexibility for future growth.',
    solution: 'We developed a modular design system that could scale with the company, focusing on clean aesthetics and memorable visual elements.',
    image: project2,
    images: [
      project2,
      project1,
      project4
    ],
    featured: true,
    tags: ['Branding', 'Illustration', 'Typography', 'Print', 'Digital'],
    year: '2024',
    client: 'Tech Startup Inc.',
    duration: '3 months'
  },
  'project-3': {
    id: 'project-3',
    title: 'Mobile App UI',
    category: 'design',
    description: 'User interface design for a fitness tracking mobile application.',
    fullDescription: 'We designed an intuitive and engaging mobile application interface for a fitness tracking platform. The design focuses on motivation, progress tracking, and community features.',
    challenge: 'Creating an interface that appeals to both beginner and advanced fitness enthusiasts while maintaining simplicity and functionality.',
    solution: 'We implemented a personalized onboarding flow, intuitive progress visualization, and social features that increased user engagement by 65%.',
    image: project3,
    images: [
      project3,
      project5,
      project6
    ],
    featured: false,
    tags: ['UI/UX', 'Figma', 'Prototyping', 'Mobile Design'],
    year: '2023',
    client: 'FitLife App',
    duration: '4 months'
  },
  'project-4': {
    id: 'project-4',
    title: 'CMS Development',
    category: 'development',
    description: 'Custom content management system with drag-and-drop functionality.',
    fullDescription: 'We built a powerful content management system that empowers non-technical users to create and manage website content with ease.',
    challenge: 'The client needed a flexible CMS that could handle complex content structures while remaining user-friendly.',
    solution: 'We developed a drag-and-drop interface with customizable content blocks and real-time preview functionality.',
    image: project4,
    images: [
      project4,
      project7,
      project8
    ],
    featured: true,
    tags: ['Vue.js', 'PHP', 'MySQL', 'REST API'],
    year: '2023',
    client: 'Media Company',
    duration: '5 months'
  },
  'project-5': {
    id: 'project-5',
    title: 'Motion Graphics',
    category: 'motion',
    description: 'Animated explainer video and motion graphics for product launch.',
    fullDescription: 'We produced a captivating animated explainer video that effectively communicated our client\'s complex product features in an engaging and memorable way.',
    challenge: 'Simplifying complex technical concepts into an easily understandable and engaging visual story.',
    solution: 'We used character animation, dynamic transitions, and strategic storytelling to create an emotional connection with the audience.',
    image: project5,
    images: [
      project5,
      project1,
      project2
    ],
    featured: false,
    tags: ['After Effects', 'Animation', 'Video', 'Storyboarding'],
    year: '2023',
    client: 'Tech Product Co.',
    duration: '2 months'
  },
  'project-6': {
    id: 'project-6',
    title: 'Web Application',
    category: 'development',
    description: 'Real-time collaborative tool for remote teams with video integration.',
    fullDescription: 'We developed a real-time collaborative platform that enables remote teams to work together seamlessly with integrated video conferencing and document sharing.',
    challenge: 'Creating a smooth real-time experience with minimal latency while maintaining data security and user privacy.',
    solution: 'We implemented WebRTC for video communication and WebSockets for real-time data synchronization with end-to-end encryption.',
    image: project6,
    images: [
      project6,
      project3,
      project4
    ],
    featured: true,
    tags: ['React', 'WebRTC', 'Socket.io', 'Node.js'],
    year: '2024',
    client: 'Remote Work Inc.',
    duration: '8 months'
  },
  'project-7': {
    id: 'project-7',
    title: 'Product Design',
    category: 'design',
    description: 'End-to-end product design for a SaaS platform.',
    fullDescription: 'We led the complete product design process for a SaaS platform, from initial user research to final UI implementation and design system creation.',
    challenge: 'Designing a complex SaaS platform that serves multiple user roles with different needs and permissions.',
    solution: 'We conducted extensive user research and created a modular design system that ensures consistency while allowing for role-specific customization.',
    image: project7,
    images: [
      project7,
      project5,
      project6
    ],
    featured: true,
    tags: ['Product Strategy', 'UX Research', 'UI Design', 'Design System'],
    year: '2024',
    client: 'SaaS Platform Co.',
    duration: '7 months'
  },
  'project-8': {
    id: 'project-8',
    title: 'Digital Marketing',
    category: 'strategy',
    description: 'Comprehensive digital marketing campaign with analytics.',
    fullDescription: 'We developed and executed a comprehensive digital marketing strategy that increased our client\'s online visibility and conversion rates through targeted campaigns and data-driven optimization.',
    challenge: 'Breaking through market saturation and establishing a strong digital presence in a competitive industry.',
    solution: 'We implemented a multi-channel approach combining SEO, content marketing, social media, and paid advertising with continuous A/B testing and optimization.',
    image: project8,
    images: [
      project8,
      project7,
      project1
    ],
    featured: false,
    tags: ['SEO', 'Content Strategy', 'Analytics', 'Social Media'],
    year: '2023',
    client: 'E-commerce Brand',
    duration: '4 months'
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      const foundProject = PROJECTS_DETAILED[id];
      setProject(foundProject);
      setLoading(false);
      
      if (!foundProject) {
        navigate('/projects');
      }
    }, 500);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="project-detail">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          color: '#fff'
        }}>
          Loading...
        </div>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const projectIds = Object.keys(PROJECTS_DETAILED);
  const currentIndex = projectIds.indexOf(id);
  const nextProjectId = projectIds[(currentIndex + 1) % projectIds.length];
  const prevProjectId = projectIds[(currentIndex - 1 + projectIds.length) % projectIds.length];

  return (
    <div className="project-detail">
      <section className="project-hero">
        <div 
          className="project-hero-bg"
          style={{ backgroundImage: `url(${project.image})` }}
        ></div>
        <div className="project-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}
          >
            {project.description}
          </motion.p>
          
          <motion.div 
            className="project-meta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="meta-item">
              <span className="meta-label">Client</span>
              <span className="meta-value">{project.client}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Year</span>
              <span className="meta-value">{project.year}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Duration</span>
              <span className="meta-value">{project.duration}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Category</span>
              <span className="meta-value" style={{ textTransform: 'capitalize' }}>
                {project.category}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="project-content">
        <motion.div 
          className="project-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2>Overview</h2>
          <p>{project.fullDescription}</p>
        </motion.div>

        <motion.div 
          className="project-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h2>The Challenge</h2>
          <p>{project.challenge}</p>
        </motion.div>

        <motion.div 
          className="project-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <h2>Our Solution</h2>
          <p>{project.solution}</p>
          
          <div className="project-tech">
            {project.tags.map((tag, index) => (
              <span key={index} className="tech-tag">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="project-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <h2>Gallery</h2>
          <div className="project-gallery">
            {project.images.map((image, index) => (
              <div key={index} className="gallery-item">
                <img src={image} alt={`${project.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="project-navigation"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <Link to={`/projects/${prevProjectId}`} className="nav-btn prev">
            ← Previous Project
          </Link>
          <Link to="/projects" className="nav-btn">
            Back to Projects
          </Link>
          <Link to={`/projects/${nextProjectId}`} className="nav-btn next">
            Next Project →
          </Link>
        </motion.div>
      </section>

      <AdvancedFooter />
    </div>
  );
};

export default ProjectDetail;