import { useAppContext } from '../context/AppContext';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage() {
  const { filteredProjects, searchTerm, setSearchTerm, techFilter, setTechFilter, techOptions } = useAppContext();

  return (
    <section className="page projects-page">
      <div className="section-header">
        <h2>Projects</h2>
        <p>Browse all projects, filter by technology, and open project details with dynamic routing.</p>
      </div>

      <div className="filters-row">
        <input
          type="search"
          placeholder="Search projects"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select value={techFilter} onChange={(event) => setTechFilter(event.target.value)}>
          {techOptions.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>

      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)
        ) : (
          <p className="empty-state">No projects match your search and filter criteria.</p>
        )}
      </div>
    </section>
  );
}
