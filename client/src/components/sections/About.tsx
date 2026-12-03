import { whoIAm, philosophyPrinciples } from "@/data/philosophy";
import { interests } from "@/data/interests";
export default function About() {
  return (
    <section id="about" className="folio-about">
      <div className="container">
        <div className="folio-section-line">
          <span>Background</span>
          <span aria-hidden="true">[ — ]</span>
        </div>
        <div className="engineer-layout">
          <h2 className="folio-title" data-arrive>
            The
            <br />
            <em>Engineer</em>
            <span className="engineer-mark" aria-hidden="true">
              ✳
            </span>
          </h2>
          <div className="engineer-copy">
            {whoIAm.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="outside-poster" data-arrive>
          <h3>
            Outside
            <br />
            <em>the Code</em>
            <span aria-hidden="true">( )</span>
          </h3>
          <div>
            {whoIAm.outsideTheCode.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="principles-layout">
          <div className="principles-intro">
            <span className="folio-label">Engineering Philosophy</span>
            <h3>
              Principles that
              <br />
              <em>have held up</em>
            </h3>
            <p>
              Not rules. Observations that have proven useful enough to keep.
            </p>
          </div>
          <div className="principles-stack">
            {philosophyPrinciples.map((p, i) => (
              <article
                key={p.statement}
                className={`principle-print principle-print-${i}`}
                data-arrive
              >
                <span className="principle-symbol" aria-hidden="true">
                  {["↗", "⊞", "—", "◎", "+"][i]}
                </span>
                <div>
                  <h4>{p.statement}</h4>
                  <p>{p.elaboration}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="interests-strip">
          <h3>
            Systems <em>Interests</em>
          </h3>
          <div className="interests-strip-grid">
            {interests.map((item) => (
              <article key={item.name}>
                <h4>
                  {item.name}
                  <span aria-hidden="true">+</span>
                </h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
