import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import ProjectVisuals from './ProjectVisuals';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card project-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker">PROJECT {project.number}</span>
            <h3 id="project-modal-title">{project.name}</h3>
            <p className="modal-subtitle">{project.subtitle}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <ProjectVisuals
          type={project.visual}
          imageUrl={project.imageUrl}
          name={project.name}
        />

        <div className="modal-section">
          <h4>Overview</h4>
          <p>{project.description}</p>
        </div>

        <div className="modal-section">
          <h4>Key Highlights</h4>
          <ul className="modal-highlights">
            {project.highlights.map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Tech Stack</h4>
          <div className="project-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <a
            className="btn btn-secondary"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            className="btn btn-primary"
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
