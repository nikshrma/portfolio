import { smallProjects } from "@/data/projects";
export default function MoreProjects() {
  return (
    <section className="folio-more">
      <div className="container">
        <div className="folio-section-line">
          <span>Additional Work</span>
          <span aria-hidden="true">+ +</span>
        </div>
        <div className="folio-heading-row">
          <h2 className="folio-title">
            Smaller
            <br />
            <em>Experiments</em>
          </h2>
          <p>Projects built to understand specific systems and patterns.</p>
        </div>
        <div className="experiment-posters">
          {smallProjects.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              className={`experiment-poster experiment-${i}`}
              data-arrive
            >
              <div className="experiment-title">
                <h3>{p.title}</h3>
                <span aria-hidden="true">
                  {p.id === "proteus" ? "≋" : i === 0 ? "◒" : "Aa"}
                </span>
              </div>
              <p>{p.description}</p>
              <div className="folio-tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="experiment-links">
                <a
                  className="folio-button"
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                {p.isLive && p.liveUrl && (
                  <a
                    className="folio-button"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
