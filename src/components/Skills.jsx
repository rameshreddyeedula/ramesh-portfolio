import React from 'react';
import { techSkills, tools } from '../data/portfolioData';

function SkillBadgeGrid({ items }) {
  return (
    <div className="skill-badge-grid">
      {items.map((item) => (
        <div className="skill-badge-card interactive-card" key={item.name}>
          <span
            className="skill-badge-icon"
            style={{ backgroundColor: item.color }}
            aria-hidden="true"
          >
            {item.code}
          </span>
          <span className="skill-badge-name">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-wrap glass-section">
      <div>
          <h2 className="section-heading">Skills</h2>
          <p className="section-subtitle">
            The technologies and tools used to build and deploy the projects below.
          </p>
        </div>

        <div className="skills-group">
          <h3 className="skills-group-label">Tech skills</h3>
          <SkillBadgeGrid items={techSkills} />
        </div>

        <div className="skills-group">
          <h3 className="skills-group-label">Tools</h3>
          <SkillBadgeGrid items={tools} />
        </div>
    </section>
  );
}
