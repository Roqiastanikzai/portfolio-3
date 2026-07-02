import { useState } from 'react';
import { Link } from 'react-router-dom';
import TechBadge from './TechBadge';
import { useAppContext } from '../context/AppContext';

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const { favorites, toggleFavorite } = useAppContext();
  const isFavorite = favorites.includes(project.id);

  return (
    <article className="project-card">
      <div className="project-card-head">
        <div className="project-image">{project.title.charAt(0)}</div>
        <div>
          <h3>{project.title}</h3>
          <span className={`status-badge status-${project.status.replace(/\s+/g, '').toLowerCase()}`}>
            {project.status}
          </span>
        </div>
      </div>

      <p>{project.description}</p>

      <div className="project-meta">
        <div className="tech-list">
          {project.tech.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
        <button type="button" className="star-button" onClick={() => toggleFavorite(project.id)}>
          {isFavorite ? '★ Starred' : '☆ Favorite'}
        </button>
      </div>

      <div className="progress-wrap">
        <label htmlFor={`progress-${project.id}`}>Progress</label>
        <div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={project.progress} className="progress-bar">
          <div style={{ width: `${project.progress}%` }} className="progress-fill" />
        </div>
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        className="more-info-toggle"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? 'Hide details' : 'More info'}
      </button>

      {expanded && <p className="more-info">{project.details}</p>}

      <div className="project-actions">
        <Link to={`/projects/${project.id}`} className="button secondary">
          View Project
        </Link>
        <a href={project.code} className="button" target="_blank" rel="noreferrer">
          View Code
        </a>
      </div>
    </article>
  );
}
