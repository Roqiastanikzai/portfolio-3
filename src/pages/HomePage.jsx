import { useAppContext } from '../context/AppContext';
import FeedbackCard from '../components/FeedbackCard';
import ProjectCard from '../components/ProjectCard';

export default function HomePage() {
  const { user, filteredProjects } = useAppContext();

  return (
    <section className="page home-page">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Hello, I’m</p>
          <h2>{user.name}</h2>
          <p className="hero-copy">
            I build interactive, responsive front-end experiences using React, clean component architecture, and persistent state patterns.
          </p>
        </div>
      </div>

      <div className="section-block">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>Live examples of the best work in my current portfolio.</p>
        </div>
        <div className="project-grid">
          {filteredProjects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <div className="section-block feedback-section">
        <div className="section-header">
          <h2>Client Feedback</h2>
          <p>Responsive design, fast delivery, and thoughtful UI structure.</p>
        </div>
        <div className="feedback-grid">
          <FeedbackCard author="Sara Ahmed" role="Product Manager" message="Roqia delivered a crisp portfolio with excellent accessibility and clean visuals." />
          <FeedbackCard author="Hassan K." role="Team Lead" message="The app felt professional and scalable, with reusable components and strong layout design." />
        </div>
      </div>
    </section>
  );
}
