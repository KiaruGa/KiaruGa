function About() {
  const badgeStyle = { width: '2.2em', height: '2.2em', verticalAlign: '-0.15em' };

  return (
    <>
      <section id="about">
        <h2>👨‍💻 Обо мне</h2>
        <ul>
          <li>Занимаюсь разработкой современных веб-сайтов и серверных приложений.</li>
          <li>Специализируюсь на Go (Golang) для бэкенда и на JavaScript/React для фронтенда.</li>
          <li>Постоянно развиваюсь, создаю свои проекты и автоматизирую задачи.</li>
        </ul>
      </section>

      <section id="tech">
        <h2>🛠️ Технологии и инструменты</h2>

        <div className="tech-group">
          <h3>Языки:</h3>
          <div className="flex-container">
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/go/go-original.svg" alt="Go" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JavaScript" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="CSS3" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg" alt="SQL" style={badgeStyle} /></span>
          </div>
        </div>

        <div className="tech-group">
          <h3>Фреймворки & Инструменты:</h3>
          <div className="flex-container">
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg" alt="Docker" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" style={badgeStyle} /></span>
            
            {/* Тот самый потерянный React на своем законном месте! */}
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React" style={badgeStyle} /></span>
            
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" alt="Git" style={badgeStyle} /></span>
            <span className="tech-badge"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg" alt="Linux" style={badgeStyle} /></span>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;