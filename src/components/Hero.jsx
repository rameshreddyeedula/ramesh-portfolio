import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Download, ExternalLink, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x: rx, y: ry });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="home" className="hero-section section-wrap glass-section">
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-kicker">HELLO, I AM</p>

          <h1 className="hero-title">{profile.name}</h1>

          <p className="hero-role gradient-text">{profile.role}</p>

          <p className="hero-bio">{profile.heroBio}</p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} /> View Resume
            </a>
            <a
              className="btn btn-secondary"
              href={profile.resumeDownloadUrl}
              download={profile.resumeFileName}
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="social-badge"
            >
              <Code2 size={16} /> LeetCode
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
        >
          <div
            className="portrait-stage"
            style={{
              transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`
            }}
          >
            <div className="portrait-orbit orbit-outer" aria-hidden="true" />
            <div className="portrait-orbit orbit-inner" aria-hidden="true" />
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-ring">
              <div className="portrait-frame">
                {!imgFailed ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} portrait`}
                    className="portrait-img"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <span className="portrait-fallback">RR</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
