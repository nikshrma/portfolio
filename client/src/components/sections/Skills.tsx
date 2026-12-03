import { skillGroups } from "@/data/skills";
import { currentlyLearning } from "@/data/learning";

export default function Skills() {
  return (
    <section className="folio-toolkit" aria-labelledby="toolkit-title">
      <div className="container">
        <div className="toolkit-heading">
          <div>
            <span className="folio-label">Craft</span>
            <h2 id="toolkit-title">
              Technologies <em>&amp; Tools</em>
            </h2>
          </div>
          <p>
            Grouped by domain. The categories reflect how I think about the
            stack, not alphabetical order.
          </p>
        </div>
        <div className="tool-index">
          {skillGroups.map((group) => (
            <details className="tool-group" key={group.category}>
              <summary>
                <span className="tool-category">{group.category}</span>
                <span className="tool-names">{group.skills.join(" · ")}</span>
                <span className="tool-expand" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="tool-context">
                <p>{group.description}</p>
                {group.category === "Monitoring" && (
                  <div className="tool-learning">
                    <h3>Observability Stack</h3>
                    <p>
                      Currently instrumenting systems with the Grafana stack —
                      learning what production software actually looks like from
                      the inside.
                    </p>
                    <dl>
                      {currentlyLearning.map((item) => (
                        <div key={item.name}>
                          <dt>{item.name}</dt>
                          <dd>{item.description}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
