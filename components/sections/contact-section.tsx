import { Github, Linkedin, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { profile } from "@/data/site";

const contacts = [
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    icon: Github
  },
  {
    label: "LinkedIn",
    value: profile.linkedin || "Add LinkedIn URL in data/site.ts",
    href: profile.linkedin || "#contact",
    icon: Linkedin
  },
  {
    label: "Email",
    value: profile.email,
    href: profile.emailHref,
    icon: Mail
  }
] as const;

export function ContactSection() {
  return (
    <section id="contact" className="section-shell">
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Open to internships, collaboration, and serious engineering work.</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;
          return (
            <Card key={contact.label} className="p-5">
              <Icon className="h-5 w-5 text-blue-300" />
              <p className="mt-4 text-sm text-slate-400">{contact.label}</p>
              <a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="mt-1 block break-words font-medium text-white hover:text-blue-200"
              >
                {contact.value}
              </a>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
