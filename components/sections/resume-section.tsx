import { Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/data/site";

export function ResumeSection() {
  return (
    <section id="resume" className="section-shell">
      <Card className="bg-[linear-gradient(135deg,rgba(37,99,235,0.13),rgba(15,23,42,0.7))]">
        <CardHeader>
          <p className="section-kicker">Resume</p>
          <CardTitle className="text-3xl">
            A concise overview of my projects, technical skills, and engineering
            experience.
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <p className="max-w-2xl text-slate-300">
            Interested in backend engineering, full-stack development, and
            software engineering internships.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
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
        </CardContent>
      </Card>
    </section>
  );
}
