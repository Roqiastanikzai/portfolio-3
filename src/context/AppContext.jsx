import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

const defaultProjects = [
  {
    id: '1',
    title: 'Portfolio Redesign',
    description: 'A polished personal portfolio with modern UX, animations, and responsive pages.',
    status: 'Featured',
    progress: 95,
    tech: ['React', 'CSS', 'Router'],
    details: 'This project showcases a professional developer portfolio built with React Router, reusable components, and persistent theme controls.',
    website: 'https://example.com',
    code: 'https://github.com/roqia/portfolio',
  },
  {
    id: '2',
    title: 'Task Manager App',
    description: 'A user-friendly task management tool with category filters and progress tracking.',
    status: 'Completed',
    progress: 100,
    tech: ['React', 'Context', 'LocalStorage'],
    details: 'Users can add, update, and mark tasks as completed while preferences persist across refreshes.',
    website: 'https://example.com',
    code: 'https://github.com/roqia/task-manager',
  },
  {
    id: '3',
    title: 'E-commerce Landing',
    description: 'A responsive landing page prototype for a modern online storefront.',
    status: 'In Progress',
    progress: 70,
    tech: ['React', 'Grid', 'Animations'],
    details: 'Built with mobile-first design and reusable card components for products, reviews, and calls to action.',
    website: 'https://example.com',
    code: 'https://github.com/roqia/ecommerce-landing',
  },
];

export function AppProvider({ children }) {
  const [themeMode, setThemeMode] = useState('light');
  const [favorites, setFavorites] = useState([]);
  const [projects, setProjects] = useState(defaultProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [techFilter, setTechFilter] = useState('All');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const savedFavorites = localStorage.getItem('portfolio-favorites');
    if (savedTheme) setThemeMode(savedTheme);
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-theme', themeMode);
    document.body.classList.toggle('dark', themeMode === 'dark');
    document.body.classList.toggle('light', themeMode === 'light');
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('portfolio-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (projectId) => {
    setFavorites((current) =>
      current.includes(projectId) ? current.filter((id) => id !== projectId) : [...current, projectId]
    );
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTech = techFilter === 'All' || project.tech.includes(techFilter);
      return matchesSearch && matchesTech;
    });
  }, [projects, searchTerm, techFilter]);

  const techOptions = ['All', 'React', 'CSS', 'Router', 'Context', 'LocalStorage', 'Grid', 'Animations'];

  const contextValue = {
    themeMode,
    setThemeMode,
    favorites,
    toggleFavorite,
    projects,
    filteredProjects,
    searchTerm,
    setSearchTerm,
    techFilter,
    setTechFilter,
    techOptions,
    user: {
      name: 'Roqia Stanikzai',
      title: 'Frontend Developer',
      location: 'Remote / Global',
    },
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}
