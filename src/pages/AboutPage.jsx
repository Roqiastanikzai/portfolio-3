import { useAppContext } from '../context/AppContext';

export default function AboutPage() {
  const { user } = useAppContext();

  return (
    <section className="page about-page">
      <div className="section-header">
        <h2>About Me</h2>
        <p>I’m {user.name}, a {user.title} focused on building polished React applications with strong UX and component reuse.</p>
      </div>

      <div className="split-grid">
        <div>
          <h3>What I do</h3>
          <p>
            I create modern, responsive front-end experiences using React Router, Context API, accessible UI patterns, and persistent theme controls.
          </p>
        </div>
        <div>
          <h3>How I work</h3>
          <ul>
            <li>Reusable component structure</li>
            <li>Clear navigation and dynamic project routes</li>
            <li>Persistent preferences with localStorage</li>
            <li>Responsive layouts for mobile, tablet, and desktop</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
