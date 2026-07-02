import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { themeMode, setThemeMode, user } = useAppContext();

  return (
    <header className={`navbar ${themeMode}`}>
      <div className="brand">
        <span className="brand-initials">RS</span>
        <div>
          <h1>{user.name}</h1>
          <p>{user.title}</p>
        </div>
      </div>

      <nav>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? 'active' : '')}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button
        className="theme-toggle"
        type="button"
        onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
      >
        Switch to {themeMode === 'light' ? 'dark' : 'light'} mode
      </button>
    </header>
  );
}
