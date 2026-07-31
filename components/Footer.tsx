import { SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-ghost-dim md:flex-row">
        <span>© {new Date().getFullYear()} {SITE.name}. Built end to end, by hand.</span>
        <span className="flex items-center gap-2">
          <span className="status-dot" /> ALL SYSTEMS OPERATIONAL
        </span>
      </div>
    </footer>
  );
}
