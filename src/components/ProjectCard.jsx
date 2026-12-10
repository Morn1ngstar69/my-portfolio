import Reveal from './Reveal';

export default function ProjectCard({ project, index }) {
  return (
    <Reveal className={`project-card project-${project.visual}`} delay={(index % 2) * 90}>
      <article>
        <div className="project-card-top"><span>{project.number} / SELECTED WORK</span><span className="project-arrow" aria-hidden="true">↗</span></div>
        <div className="project-art" aria-hidden="true">
          <span className="art-index">{project.number}</span>
          <span className="art-word">{project.visual === 'neatnet' ? 'NEAT' : project.visual === 'classroom' ? 'TASK' : project.visual === 'scraper' ? 'DATA' : 'MOVE'}</span>
          <span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/>
          <span className="art-caption">{project.category}</span>
        </div>
        <div className="project-copy">
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          {project.note && <p className="project-note">✳ {project.note}</p>}
          <div className="project-links">
            {project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">GitHub repository <span>↗</span></a> : <span className="link-pending">Repository link to be added</span>}
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
