export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <p className="section-kicker">About</p>
      <h2 className="section-title">Engineering-focused, curious, and building toward production systems.</h2>
      <div className="section-copy space-y-5">
        <p>
          I am a Computer Science student interested in the parts of software that
          keep products reliable after the first demo: backend systems, data
          modeling, deployment, performance, and clear system boundaries.
        </p>
        <p>
          Most of my recent work has been around full-stack applications with
          TypeScript, PostgreSQL, WebSockets, Docker, and cloud deployment. I
          like turning ideas into production-ready applications, then using what
          breaks or feels slow as a reason to learn more about distributed
          systems, DevOps, cloud infrastructure, and system design.
        </p>
        <p>
          I am also preparing for open source contribution work and want to spend
          more time in real codebases where correctness, maintainability, and
          performance matter.
        </p>
      </div>
    </section>
  );
}
