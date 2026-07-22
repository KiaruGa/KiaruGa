type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  link: string;
};

function ProjectCard({ title, description, tags, link }: ProjectCardProps) {
  return (
    <div className="project-card">
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tags">
          {/* Перебираем массив тегов с помощью метода .map() */}
          {tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>
        <a href={link} className="project-link">Смотреть проект →</a>
      </div>
    </div>
  );
}

export default ProjectCard;