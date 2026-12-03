import { profile } from "@/data/profile";
import { social } from "@/data/social";
import InkTrail from "@/components/motion/InkTrail";

export default function Hero() {
  const words = profile.heroStatement.split(" ");
  return (
    <section className="print-hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-byline">
          <span>{profile.name}</span>
          <span>
            {profile.role}
            <br />
            {profile.roleSecondary}
          </span>
        </div>
        <h1 className="hero-title">
          <span>{words.slice(0, 2).join(" ")}</span>
          <span>{" " + words.slice(2, 4).join(" ")}</span>
          <span>{" " + words.slice(4).join(" ")}</span>
        </h1>
        <a
          className="hero-stamp"
          href="#projects"
          aria-label="Explore featured work"
        >
          <span aria-hidden="true">[</span>
          <i aria-hidden="true" />
          <span aria-hidden="true">]</span>
        </a>
        <div className="hero-bottom">
          <span className="hero-location">
            {profile.location} / {profile.website}
          </span>
          <p>{profile.description}</p>
          <div className="hero-links">
            {social
              .filter((s) => ["GitHub", "Dev.to"].includes(s.label))
              .map((s) => (
                <a
                  className="ink-link"
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            <a className="ink-link" href="#projects">
              View Work ↓
            </a>
          </div>
        </div>
        <p className="hero-note">
          I study how software works beneath the surface, not just how to use
          it, but why it behaves the way it does under load, across networks,
          and at scale.
        </p>
      </div>
      <InkTrail />
    </section>
  );
}
