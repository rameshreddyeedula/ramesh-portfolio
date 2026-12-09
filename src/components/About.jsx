import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { about, certifications, education } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-wrap content-section">
      <div>
        <h2 className="section-heading">About Me</h2>
        <p className="about-summary">{about.summary}</p>
      </div>

      <div className="stats-row">
        {about.stats.map((stat) => (
          <div className="stat-card interactive-card" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="about-subsection">
        <h3 className="subsection-title">Education</h3>
        <div className="timeline">
          {education.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card interactive-card">
                <span className="timeline-badge">{item.period}</span>
                <h4>{item.title}</h4>
                <p>{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-subsection">
        <h3 className="subsection-title">Certifications</h3>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card interactive-card"
            >
              <div className="cert-card-top">
                <span className="cert-issuer">
                  <Award size={15} /> {cert.issuer}
                </span>
                <ExternalLink size={14} className="cert-ext" />
              </div>
              <h4>{cert.title}</h4>
              <span className="cert-action">
                View Certificate <ExternalLink size={13} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
