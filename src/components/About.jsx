import React from 'react';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { about, certifications, education } from '../data/portfolioData';

export default function About() {
  return (
    <>
      <section id="about" className="section-wrap glass-section">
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
      </section>

      <section id="education" className="section-wrap glass-section">
        <div className="box-title-row">
          <span className="box-icon" aria-hidden="true">
            <GraduationCap size={19} />
          </span>
          <h2 className="section-heading section-heading-sm">Education History</h2>
        </div>

        <div className="timeline">
          {education.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card interactive-card">
                <div className="edu-card-top">
                  <span className="timeline-badge">{item.period}</span>
                  <span className="edu-score">{item.score}</span>
                </div>
                <h4>{item.title}</h4>
                {item.branch && <p className="edu-branch">{item.branch}</p>}
                <p className="edu-school">{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="certifications" className="section-wrap glass-section">
        <div className="cert-header">
          <span className="cert-eyebrow">CERTIFICATIONS</span>
          <h2 className="section-heading">Verified Certificates</h2>
          <p className="section-subtitle cert-subtitle">
            Industry-aligned assessments and technical certifications. Click any card to view the certificate in a new tab.
          </p>
        </div>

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
                <span className="cert-icon-box" aria-hidden="true">
                  <Award size={17} />
                </span>
                <span className="cert-badge">{cert.badge}</span>
              </div>
              <h4>{cert.title}</h4>
              <p className="cert-issuer">{cert.issuer}</p>
              <p className="cert-detail">{cert.detail}</p>
              <span className="cert-action">
                View Certificate <ExternalLink size={13} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
