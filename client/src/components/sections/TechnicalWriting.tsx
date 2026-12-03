import { articles, writingIntro } from "@/data/articles";
export default function TechnicalWriting() {
  return (
    <section id="writing" className="folio-writing">
      <div className="container">
        <div className="folio-section-line">
          <span>Writing</span>
          <a
            className="ink-link"
            href={writingIntro.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read on {writingIntro.platform}
          </a>
        </div>
        <div className="folio-heading-row">
          <h2 className="folio-title">
            Technical
            <br />
            <em>Writing</em>
            <span className="writing-star" aria-hidden="true">
              ✳
            </span>
          </h2>
          <p>{writingIntro.description}</p>
        </div>
        <div className="writing-posters">
          {articles.map((a, i) => (
            <a
              key={a.id}
              className={`writing-poster writing-poster-${i}`}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              data-arrive
            >
              <div className="writing-meta">
                <span>{a.publishedAt}</span>
                <span>{a.readingTime}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <div className="folio-tags">
                {a.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <span className="writing-read">
                Read article <span aria-hidden="true">+</span>
              </span>
              <span className="writing-corner" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
