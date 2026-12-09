import React from 'react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <div className="footer-left">
        <a className="brand" href="#home">
          <span className="brand-first">Ramesh</span>{' '}
          <span className="brand-last">Reddy</span>
        </a>
        <span className="footer-note">
          {profile.location}
        </span>
      </div>

      <div className="footer-links">
        <a href="#about">About Me</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
