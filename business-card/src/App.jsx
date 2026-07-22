import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Footer from './components/Footer';
import ProjectCard from './components/ProjectCard';

function App() {
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [selectedTech, setSelectedTech] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const toggleTheme = () => {
    setIsLightTheme(!isLightTheme);
  };

  const localProjectsData = [
    {
      title: "Task Tracker API",
      description: "Высоконагруженный бэкенд на Go для управления задачами. Чистая архитектура, JWT-авторизация и PostgreSQL.",
      tags: ["Go", "PostgreSQL", "Docker"],
      link: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Фронтенд-приложение на React, отображающее прогноз погоды в реальном времени с интеграцией стороннего API.",
      tags: ["React", "JavaScript", "API"],
      link: "#"
    }
  ];

  useEffect(() => {
    // Функция для скачивания данных с нашего Go бэкенда
    const fetchProjects = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/projects');
        if (!response.ok) {
          throw new Error('Ошибка при загрузке данных с сервера');
        }
        const data = await response.json();
        setProjects(data); // Записываем реальные проекты бэкенда в состояние
      } catch (error) {
        console.error("Не удалось загрузить проекты:", error);
      } finally {
        setIsLoading(false); // Выключаем лоадер в любом случае
      }
    };

    fetchProjects();
  }, []); // Выполнить 1 раз при старте

// Добавляем проверку Array.isArray(projects) перед фильтрацией
  const filteredProjects = Array.isArray(projects) 
    ? projects.filter(project => {
        const matchesTech = selectedTech === 'all' || project.tags.includes(selectedTech);
        const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTech && matchesSearch;
      })
    : [];

  return (
    <div className={`app-container ${isLightTheme ? 'light-theme' : ''}`}>
      <Header onThemeToggle={toggleTheme} />
      
      <main>
        <About />

        <section id="projects">
          <h2>📁 Мои проекты</h2>

          <div style={{ marginBottom: '20px' }}>
            <input 
              type="text" 
              placeholder="🔍 Живой поиск по названию..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: '10px',
                width: '100%',
                maxWidth: '400px',
                borderRadius: '6px',
                border: '1px solid #30363d',
                backgroundColor: '#21262d',
                color: '#ffffff'
              }}
            />
          </div>

          <div className="filter-buttons" style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
            <button className={`filter-btn ${selectedTech === 'all' ? 'active' : ''}`} onClick={() => setSelectedTech('all')}>Все</button>
            <button className={`filter-btn ${selectedTech === 'Go' ? 'active' : ''}`} onClick={() => setSelectedTech('Go')}>Go (Backend)</button>
            <button className={`filter-btn ${selectedTech === 'React' ? 'active' : ''}`} onClick={() => setSelectedTech('React')}>React (Frontend)</button>
          </div>

          <div className="projects-grid">
            {isLoading ? (
              <p style={{ color: '#58a6ff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                ⏳ Загрузка проектов с сервера...
              </p>
            ) : filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <ProjectCard 
                  key={index}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  link={project.link}
                />
              ))
            ) : (
              <p style={{ color: '#8b949e' }}>Проекты не найдены 🔍</p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;