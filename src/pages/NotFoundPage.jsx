import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page notfound-page">
      <div className="section-header">
        <h2>404 — Page not found</h2>
        <p>The page you requested does not exist.</p>
        <Link to="/" className="button">
          Return home
        </Link>
      </div>
    </section>
  );
}
