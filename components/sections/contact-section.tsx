import { Download, Eye, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      <p className="section-kicker">Contact & Resume</p>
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

      <Card className="mt-8 bg-[linear-gradient(135deg,rgba(37,99,235,0.08),rgba(15,23,42,0.5))] border-blue-900/30">
        <div className="flex flex-col items-center justify-between gap-6 p-6 md:flex-row md:p-8">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-medium text-white">Looking for more details?</h3>
            <p className="mt-2 text-slate-400">
              View or download my resume for a complete overview of my experience.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild>
              <a href={profile.resumeDownload} download>
                <Download size={17} />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={profile.resumeView}>
                <Eye size={17} />
                View Resume
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
