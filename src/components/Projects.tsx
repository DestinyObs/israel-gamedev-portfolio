import { useEffect, useRef } from 'react';
import { projects } from '../data/projects';

function ProjectCard({ project, delay }: { project: typeof projects[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.disconnect(); } },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="project-card reveal" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className={`project-thumb ${project.thumb}`}>
        <div className="thumb-icon">{project.emoji}</div>
        <div className="thumb-overlay">
          <span className="proj-engine">{project.engine}</span>
          <span className="proj-platform">{project.platform}</span>
        </div>
      </div>
      <div className="project-body">
        <div className="project-genre mono">{project.genre}</div>
        <h3 className="project-name">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
        <div className="proj-tech">
          {project.tech.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const els = [titleRef.current, subRef.current];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) (e.target as HTMLElement).classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-eye mono">// featured work</div>
        <h2 className="section-title centered reveal" ref={titleRef}>Games I've Built</h2>
        <p className="section-sub centered reveal" ref={subRef}>
          A selection of projects spanning multiple genres, platforms, and technical challenges.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i % 2 === 0 ? 0 : 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
