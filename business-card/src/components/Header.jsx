function Header({ onThemeToggle }) {
  return (
    <header style={{ textAlign: 'center', padding: '40px 0' }}>

      {/* Вешаем встроенное в React событие onClick */}
      <button className="theme-btn" onClick={onThemeToggle}>
        ☀️ / 🌙
      </button>
      <h1>Привет, я KiaruGa! 👋</h1>
      <p className="subtitle">Backend & Frontend Developer • Go • JavaScript</p>
      <a href="https://github.com/KiaruGa" target="_blank" rel="noreferrer" className="github-link">
        GitHub Profile
      </a>
    </header>
  );
}

export default Header;