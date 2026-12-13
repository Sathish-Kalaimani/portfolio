import React, { useMemo, useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { PictureFrame } from './PictureFrame';
import { CountUp } from './CountUp';
import { FaGithub, FaLinkedin, FaEnvelope, FaJava, FaReact, FaAward, FaBriefcase, FaCertificate, FaMapMarkerAlt } from 'react-icons/fa';
import { SiSpringboot, SiGithubcopilot } from 'react-icons/si';

export function Hero({ isAvailableForOpportunities = false }) {
  const [yearsExp, setYearsExp] = useState(17);
  const [statusTooltipOpen, setStatusTooltipOpen] = useState(false);
  const [locationTooltipOpen, setLocationTooltipOpen] = useState(false);
  
  const name = "Sathish Kalaimani";
  const title = "Java Full Stack Solutions | Application Architect";
  const subtitle = "Staff Software Engineer";
  const tagline = "Specializing in designing and delivering scalable software that performs in the real world.";
  const location = "Bentonville, AR"; // Change to your location

  // Simple fade-in animation variants

  useEffect(() =>{
    const startDate = new Date('2009-05-07');  
    const today = new Date();
    const years = (today - startDate)/31536000000;
    setYearsExp(Math.floor(years));
  },[]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const fadeInFast = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  // Memoize background animations to prevent re-renders
  const floatAnimation = useMemo(() => ({
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }), []);

  return (
    <motion.section
      className="hero"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      {/* Animated background elements */}
      <motion.div 
        className="hero-bg-circle hero-bg-circle-1"
        animate={floatAnimation}
        style={{willChange:'transform'}}
      />
      <motion.div 
        className="hero-bg-circle hero-bg-circle-2"
        animate={{
          y: [0, 20, 0],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        style={{willChange:'transform'}}
      />

      <div className="hero-inner">
        <motion.div
          className="hero-content"
          variants={fadeIn}
        >
          <motion.div className="hero-name-row" variants={fadeIn}>
            <h1>{name}</h1>
            <div
              className={`hero-location-control${locationTooltipOpen ? ' is-open' : ''}`}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setLocationTooltipOpen(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== 'touch' && !event.currentTarget.contains(event.currentTarget.ownerDocument.activeElement)) {
                  setLocationTooltipOpen(false);
                }
              }}
              onFocusCapture={() => setLocationTooltipOpen(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
                  setLocationTooltipOpen(false);
                }
              }}
            >
              <button
                type="button"
                className="hero-location-trigger"
                aria-label={`Location: ${location}`}
                aria-describedby="hero-location-tooltip"
                onPointerDown={(event) => {
                  if (event.pointerType === 'touch') {
                    setLocationTooltipOpen((open) => !open);
                  }
                }}
              >
                <FaMapMarkerAlt aria-hidden="true" />
              </button>
              <span
                className="hero-location-tooltip"
                id="hero-location-tooltip"
                role="tooltip"
                style={{
                  opacity: locationTooltipOpen ? 1 : 0,
                  visibility: locationTooltipOpen ? 'visible' : 'hidden'
                }}
              >
                {location}
              </span>
            </div>
          </motion.div>
          
          <motion.h2 variants={fadeIn}>
            {title}
          </motion.h2>

          <motion.p className="hero-subtitle" variants={fadeIn}>
            {subtitle} <span>@ </span><span className="hero-company">Walmart</span>
          </motion.p>
          
          <motion.p className="hero-tagline" variants={fadeIn}>
            {tagline}
          </motion.p>

          {/* Quick Stats Mini Bar */}
          <motion.div className="hero-quick-stats" variants={fadeInFast}>
            <div className="quick-stat-icon" role="img" aria-label="Java" title="Java">
              <FaJava size={20} aria-hidden="true" />
            </div>
            <div className="quick-stat-icon" role="img" aria-label="Spring Boot" title="Spring Boot">
              <SiSpringboot size={20} aria-hidden="true" />
            </div>
            <div className="quick-stat-icon" role="img" aria-label="React" title="React">
              <FaReact size={20} aria-hidden="true" />
            </div>
            <div className="quick-stat-icon" role="img" aria-label="GitHub Copilot" title="GitHub Copilot">
              <SiGithubcopilot size={20} aria-hidden="true" />
            </div>
            <div className="quick-stat-icon" role="img" aria-label="ChatGPT by OpenAI" title="ChatGPT by OpenAI">
              <img src={`${process.env.PUBLIC_URL}/openai-icon.svg`} alt="" aria-hidden="true" width="20" height="20" />
            </div>
          </motion.div>

          {/* Location Badge - Bottom Position */}
          <motion.div className="hero-bottom-badges" variants={fadeInFast}>
            <div className="hero-social">
              <a 
                href="https://github.com/Sathish-Kalaimani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaGithub size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/sathish-kalaimani-83927557/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaLinkedin size={24} />
              </a>
              <a 
                href="mailto:contact@sathishkalaimani.com"
                className="social-icon"
              >
                <FaEnvelope size={24} />
              </a>
            </div>
            
            <div className="hero-cta">
              <a href="#experience" className="btn btn-primary">
                View Experience
              </a>
              <a href="#contact" className="btn btn-outline">
                Let's Connect
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-container"
          variants={fadeIn}
        >
          <div className={`hero-photo-stage${isAvailableForOpportunities ? ' is-available' : ''}`}>
            <PictureFrame />

            <div
              className={`hero-status-control${statusTooltipOpen ? ' is-open' : ''}`}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setStatusTooltipOpen(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== 'touch' && !event.currentTarget.contains(event.currentTarget.ownerDocument.activeElement)) {
                  setStatusTooltipOpen(false);
                }
              }}
              onFocusCapture={() => setStatusTooltipOpen(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
                  setStatusTooltipOpen(false);
                }
              }}
            >
              <button
                type="button"
                className="hero-status-trigger"
                aria-label={`Availability status: ${isAvailableForOpportunities ? 'Available' : 'Focused on Current Role'}`}
                aria-describedby="hero-status-tooltip"
                onPointerDown={(event) => {
                  if (event.pointerType === 'touch') {
                    setStatusTooltipOpen((open) => !open);
                  }
                }}
              >
                <span className="hero-status-indicator" aria-hidden="true" />
              </button>
              <span
                className="hero-status-tooltip"
                id="hero-status-tooltip"
                role="tooltip"
                style={{
                  opacity: statusTooltipOpen ? 1 : 0,
                  visibility: statusTooltipOpen ? 'visible' : 'hidden'
                }}
              >
                {isAvailableForOpportunities ? 'Available for Opportunities' : 'Focused on Current Role'}
              </span>
            </div>

            <motion.div className="photo-highlights" variants={fadeInFast}>
              <div className="photo-highlight photo-highlight-awards">
                <span className="photo-highlight-icon photo-highlight-icon-awards">
                  <FaAward aria-hidden="true" />
                  <strong><CountUp end={9} duration={2}/></strong>
                </span>
                <small>Awards</small>
              </div>
              <div className="photo-highlight photo-highlight-certifications">
                <span className="photo-highlight-icon photo-highlight-icon-certifications">
                  <FaCertificate aria-hidden="true" />
                  <strong><CountUp end={4} duration={2} /></strong>
                </span>
                <small>Certificates</small>
              </div>
              <div className="photo-highlight photo-highlight-experience">
                <span className="photo-highlight-icon photo-highlight-icon-experience">
                  <FaBriefcase aria-hidden="true" />
                  <strong><CountUp end={yearsExp} duration={2} /></strong>
                </span>
                <small>Years Experience</small>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
