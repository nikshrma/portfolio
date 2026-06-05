import { Terminal } from "lucide-react";
import { skills } from "@/data/site";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">
            A practical stack for building and shipping web applications.
          </h2>
          <p className="section-copy">
            I focus on TypeScript-first full-stack development, backend systems,
            deployment workflows, and the infrastructure pieces that make an
            application reliable outside localhost.
          </p>
        </div>
        <div className="overflow-hidden rounded-lg border border-blue-300/20 bg-[#081522] shadow-2xl shadow-blue-950/20">
          <div className="flex items-center gap-2 border-b border-blue-300/10 px-4 py-3 text-slate-400">
            <Terminal size={17} />
            <span className="font-mono text-xs">skills</span>
          </div>
          <div className="overflow-x-auto p-5 sm:p-6">
            <div className="min-w-[560px] font-mono text-sm leading-8 text-slate-200">
              <p>
                <span className="text-blue-300">$</span>{" "}
                <span className="text-white">tech-stack</span>
              </p>
              <div className="mt-5 grid gap-1">
                {skills.map((group) => (
                  <div
                    key={group.title}
                    className="grid grid-cols-[8rem_1fr] items-start gap-5"
                  >
                    <span className="lowercase text-slate-500">
                      {group.title}
                    </span>
                    <span className="break-words text-slate-100">
                      {group.skills.join(" ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
