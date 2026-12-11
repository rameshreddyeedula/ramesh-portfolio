import React, { useState } from 'react';
import { ArrowUpRight, Expand, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectVisuals from './ProjectVisuals';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-wrap glass-section">
      <div>
          <h2 className="section-heading">Projects</h2>
          <p className="section-subtitle">
            Three deployed projects. Click any preview to inspect full-size, or explore the source code and live demo.
          </p>
        </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card interactive-card" key={project.id}>
            <button
              type="button"
              className="project-visual-trigger"
              onClick={() => setSelectedProject(project)}
              aria-label={`Enlarge ${project.name} preview`}
            >
              <ProjectVisuals
                type={project.visual}
                imageUrl={project.imageUrl}
                name={project.name}
              />
              <span className="pv-zoom-hint">
                <Expand size={13} /> Click to enlarge
              </span>
            </button>

            <div className="project-body">
              <div className="project-head">
                <div>
                  <span className="project-tag">PROJECT {project.number}</span>
                  <h3>{project.name}</h3>
                </div>
                <button
                  type="button"
                  className="project-more-link"
                  onClick={() => setSelectedProject(project)}
                >
                  Details
                </button>
              </div>
              <p className="project-sub">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="project-btn"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} /> GitHub
                </a>
                <a
                  className="project-btn primary"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
