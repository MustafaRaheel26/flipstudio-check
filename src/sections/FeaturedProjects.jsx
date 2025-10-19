// src/sections/FeaturedProjects.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './FeaturedProjects.css';

// Import project images from assets
import project1 from '../assets/Projects-1.jpeg';
import project2 from '../assets/Projects-2.jpeg';
import project3 from '../assets/Projects-3.jpeg';
import project4 from '../assets/Projects-4.jpeg';
import project5 from '../assets/Projects-5.jpeg';
import project6 from '../assets/Projects-6.jpeg';
import project7 from '../assets/Projects-7.jpeg';
import project8 from '../assets/Projects-8.jpeg';

const projects = [
  {
    id: 1,
    image: project1,
    title: 'E-commerce Platform',
    category: 'Development'
  },
  {
    id: 2,
    image: project2,
    title: 'Brand Identity',
    category: 'Design'
  },
  {
    id: 3,
    image: project3,
    title: 'Mobile App UI',
    category: 'Design'
  },
  {
    id: 4,
    image: project4,
    title: 'CMS Development',
    category: 'Development'
  },
  {
    id: 5,
    image: project5,
    title: 'Motion Graphics',
    category: 'Animation'
  },
  {
    id: 6,
    image: project6,
    title: 'Web Application',
    category: 'Development'
  },
  {
    id: 7,
    image: project7,
    title: 'Product Design',
    category: 'Design'
  },
  {
    id: 8,
    image: project8,
    title: 'Digital Marketing',
    category: 'Strategy'
  }
];

// Create different project groups for each section to show variety
const createProjectGroups = (startIndex = 0) => {
  const groups = [];
  for (let i = startIndex; i < projects.length + startIndex; i += 3) {
    const group = [
      projects[i % projects.length],
      projects[(i + 1) % projects.length], 
      projects[(i + 2) % projects.length]
    ].filter(Boolean);
    
    if (group.length === 3) {
      groups.push(group);
    }
  }
  
  // Ensure we have enough groups
  while (groups.length < 4) {
    groups.push([...projects].slice(0, 3));
  }
  
  return groups;
};

const SliderSection = ({ groups, sliderOnLeft = true, sectionTitle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % groups.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [groups.length]);

  const currentGroup = groups[currentIndex];

  return (
    <div className={`slider-section ${sliderOnLeft ? 'slider-left' : 'slider-right'}`}>
      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="section-subtitle"
      >
        {sectionTitle}
      </motion.h3>
      
      <div className="horizontal-content">
        {/* Conditionally render slider and text space based on sliderOnLeft prop */}
        {sliderOnLeft ? (
          <>
            {/* Slider on Left */}
            <div className="slider-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="slider-group"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <div className="triangular-group">
                    {/* Top Card */}
                    {currentGroup[0] && (
                      <motion.div
                        className="project-card-horizontal top-card-horizontal"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        onClick={() => navigate(`/projects/${currentGroup[0].id}`)}
                      >
                        <img src={currentGroup[0].image} alt={currentGroup[0].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[0].title}</h4>
                          <span>{currentGroup[0].category}</span>
                        </div>
                      </motion.div>
                    )}

                    {/* Bottom Card */}
                    {currentGroup[1] && (
                      <motion.div
                        className="project-card-horizontal bottom-card-horizontal"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onClick={() => navigate(`/projects/${currentGroup[1].id}`)}
                      >
                        <img src={currentGroup[1].image} alt={currentGroup[1].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[1].title}</h4>
                          <span>{currentGroup[1].category}</span>
                        </div>
                      </motion.div>
                    )}

                    {/* Middle-right Card */}
                    {currentGroup[2] && (
                      <motion.div
                        className="project-card-horizontal middle-card-horizontal"
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        onClick={() => navigate(`/projects/${currentGroup[2].id}`)}
                      >
                        <img src={currentGroup[2].image} alt={currentGroup[2].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[2].title}</h4>
                          <span>{currentGroup[2].category}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Dots */}
              <div className="horizontal-nav">
                {groups.map((_, index) => (
                  <button
                    key={index}
                    className={`horizontal-dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            </div>

            {/* Text Space on Right */}
            <div className="text-space">
              <div className="text-content">
                <h4>Creative Solutions</h4>
                <p>Innovative approaches to complex design challenges, delivering exceptional user experiences.</p>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Text Space on Left */}
            <div className="text-space">
              <div className="text-content">
                <h4>Technical Excellence</h4>
                <p>Cutting-edge development practices ensuring robust, scalable, and maintainable solutions.</p>
              </div>
            </div>

            {/* Slider on Right */}
            <div className="slider-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="slider-group"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <div className="triangular-group">
                    {/* Top Card */}
                    {currentGroup[0] && (
                      <motion.div
                        className="project-card-horizontal top-card-horizontal"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        onClick={() => navigate(`/projects/${currentGroup[0].id}`)}
                      >
                        <img src={currentGroup[0].image} alt={currentGroup[0].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[0].title}</h4>
                          <span>{currentGroup[0].category}</span>
                        </div>
                      </motion.div>
                    )}

                    {/* Bottom Card */}
                    {currentGroup[1] && (
                      <motion.div
                        className="project-card-horizontal bottom-card-horizontal"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onClick={() => navigate(`/projects/${currentGroup[1].id}`)}
                      >
                        <img src={currentGroup[1].image} alt={currentGroup[1].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[1].title}</h4>
                          <span>{currentGroup[1].category}</span>
                        </div>
                      </motion.div>
                    )}

                    {/* Middle-right Card */}
                    {currentGroup[2] && (
                      <motion.div
                        className="project-card-horizontal middle-card-horizontal"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        onClick={() => navigate(`/projects/${currentGroup[2].id}`)}
                      >
                        <img src={currentGroup[2].image} alt={currentGroup[2].title} />
                        <div className="card-info-horizontal">
                          <h4>{currentGroup[2].title}</h4>
                          <span>{currentGroup[2].category}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Dots */}
              <div className="horizontal-nav">
                {groups.map((_, index) => (
                  <button
                    key={index}
                    className={`horizontal-dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default function FeaturedProjects() {
  const navigate = useNavigate();

  // Create different project groups for each section
  const section1Groups = createProjectGroups(0);
  const section2Groups = createProjectGroups(2);
  const section3Groups = createProjectGroups(4);

  return (
    <section className="featured-projects-horizontal">
      <div className="horizontal-container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="horizontal-title"
        >
          Featured Projects
        </motion.h2>
        
        {/* Section 1: Slider on Left */}
        <SliderSection 
          groups={section1Groups} 
          sliderOnLeft={true}
          sectionTitle="Design Innovation"
        />

        {/* Section 2: Slider on Right */}
        <SliderSection 
          groups={section2Groups} 
          sliderOnLeft={false}
          sectionTitle="Development Excellence"
        />

        {/* Section 3: Slider on Left */}
        <SliderSection 
          groups={section3Groups} 
          sliderOnLeft={true}
          sectionTitle="Creative Strategy"
        />

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="horizontal-cta"
          onClick={() => navigate('/projects')}
        >
          View All Projects
        </motion.button>
      </div>
    </section>
  );
}