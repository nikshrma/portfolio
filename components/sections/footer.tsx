import { profile } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col gap-3 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p className="font-medium text-slate-200">{profile.name}</p>
        <p>Built with Next.js, Tailwind, and shadcn/ui.</p>
        <p>&copy; {year} {profile.name}</p>
      </div>
    </footer>
  );
}
