import { profile } from "@/data/profile";
import { social } from "@/data/social";
const links = [
  ...social.filter((s) => ["GitHub", "LinkedIn"].includes(s.label)),
  {
    label: "Email",
    url: `mailto:${profile.email}`,
    handle: profile.email,
    description: "Direct message",
  },
  {
    label: "Resume",
    url: profile.resumeUrl,
    handle: "Download PDF",
    description: "Full CV",
  },
];
export default function Contact() {
  return (
    <section id="contact" className="folio-contact">
      <div className="container">
        <div className="folio-section-line">
          <span>Reach Out</span>
          <span aria-hidden="true">[ + ]</span>
        </div>
        <h2 className="contact-title" data-arrive>
          Interested in
          <br />
          <em>distributed systems,</em>
          <br />
          backend engineering,
          <br />
          <em>or infrastructure?</em>
        </h2>
        <div className="contact-intro">
          <span className="contact-flower" aria-hidden="true">
            ✳
          </span>
          <div>
            <p>
              I am open to conversations about backend systems, engineering
              roles, and technical writing collaborations.
            </p>
            <a className="folio-button" href={`mailto:${profile.email}`}>
              Send an email
            </a>
          </div>
        </div>
        <div className="contact-tiles">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
            >
              <h3>
                {link.label}
                <span aria-hidden="true">+</span>
              </h3>
              <p>{link.handle}</p>
              <span>{link.description}</span>
            </a>
          ))}
        </div>
        <footer className="print-footer">
          <a href="#" aria-label="Back to top">
            {profile.name}
            <span aria-hidden="true"> [–]</span>
          </a>
          <p>I walk with doubt, but I walk.</p>
        </footer>
      </div>
    </section>
  );
}
