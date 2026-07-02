import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import TechBadge from '../components/TechBadge';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { projects } = useAppContext();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="page project-details-page">
        <h2>Project not found</h2>
        <p>The requested project does not exist.</p>
        <Link to="/projects" className="button">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="page project-details-page">
      <div className="section-header">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>
      <div className="details-grid">
        <div className="project-summary-card">
          <span className={`status-badge status-${project.status.replace(/\s+/g, '').toLowerCase()}`}>
            {project.status}
          </span>
          <p>{project.details}</p>
          <div className="tech-list">
            {project.tech.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
          <div className="project-actions">
            <a href={project.website} className="button" target="_blank" rel="noreferrer">
              Visit Website
            </a>
            <a href={project.code} className="button secondary" target="_blank" rel="noreferrer">
              View Code
            </a>
          </div>
        </div>
        <div className="project-overview">
          <div className="info-card">
            <h3>Project overview</h3>
            <p>This route demonstrates dynamic routing and direct access to the project object from global state.</p>
            <ul>
              <li>Project ID: {project.id}</li>
              <li>Status: {project.status}</li>
              <li>Progress: {project.progress}%</li>
            </ul>
          </div>
        </div>
      </div>
      <Link to="/projects" className="button outline">
        Back to Projects
      </Link>
    </section>
  );
}
