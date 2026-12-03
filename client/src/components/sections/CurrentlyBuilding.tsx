import { currentlyBuilding } from "@/data/projects";
export default function CurrentlyBuilding() {
  const project = currentlyBuilding[0];
  if (!project) return null;
  return (
    <section className="folio-building">
      <div className="container">
        <div className="folio-section-line">
          <span>Active Development</span>
          <span aria-hidden="true">[ + ]</span>
        </div>
        <div className="building-head" data-arrive>
          <h2>{project.title}</h2>
          <span className="building-seal" aria-hidden="true">
            ✳
          </span>
        </div>
        <div className="building-description">
          <p>{project.description}</p>
          <div>
            <span className="folio-label">Stack</span>
            <div className="folio-tags">
              {project.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <a
              className="folio-button"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on GitHub
            </a>
          </div>
        </div>
        <h3 className="folio-label building-problems-label">
          Open Engineering Problems
        </h3>
        <div className="building-problems">
          {project.challenges.map((c, i) => (
            <article key={c} data-arrive>
              <span aria-hidden="true">{["↯", "↻", "◴", "⌁"][i]}</span>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
