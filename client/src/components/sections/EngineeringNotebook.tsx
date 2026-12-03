import { notebookEntries } from "@/data/notebook";
const categories: Record<string, string> = {
  benchmarking: "Benchmarking",
  observability: "Observability",
  profiling: "Profiling",
  infrastructure: "Infrastructure",
  experiment: "Experiment",
};
export default function EngineeringNotebook() {
  return (
    <section className="folio-notebook">
      <div className="container">
        <div className="folio-section-line">
          <span>Field Notes</span>
          <span>Not polished articles. Honest field notes.</span>
        </div>
        <div className="folio-heading-row">
          <h2 className="folio-title">
            Engineering
            <br />
            <em>Notebook</em>
          </h2>
          <p>
            Observations from benchmarking experiments, profiling sessions, and
            infrastructure investigations. These are working notes — documenting
            what I measured, what I found, and what it changed about how I
            think.
          </p>
        </div>
        <div className="notebook-sheets">
          {notebookEntries.map((entry, i) => (
            <article
              key={entry.id}
              className={`notebook-sheet notebook-sheet-${i}`}
              data-arrive
            >
              <div className="notebook-cover">
                <div className="notebook-meta">
                  <span>{categories[entry.category]}</span>
                  <span>{entry.date}</span>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
                <div className="folio-tags">
                  {entry.tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <span className="notebook-glyph" aria-hidden="true">
                  {["≋", "⊞", "↔"][i]}
                </span>
              </div>
              <div className="notebook-findings">
                <h4 className="folio-label">Observations</h4>
                {entry.findings.map((f, i) => (
                  <div key={f}>
                    <span aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p>{f}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
