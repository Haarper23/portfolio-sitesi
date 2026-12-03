import { projects } from "@/lib/data/projects";

export default function StatsStrip() {
  const totalProjects = projects.length;

  const releasedOrCompleted = projects.filter(
    (p) => p.status === "Completed" || p.status === "Released - v1.0.0"
  ).length;

  const inDevelopment = projects.filter((p) => p.status === "In Development").length;

  const distinctTechs = new Set(projects.flatMap((p) => p.tags)).size;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-parchment/[0.08]">
        <div className="p-8 flex flex-col items-center md:items-start justify-center border-r border-b border-parchment/[0.08]">
          <span className="font-display font-bold text-parchment text-4xl md:text-5xl tracking-tight">
            {totalProjects}
          </span>
          <span className="label-mono mt-1 text-[11px] uppercase tracking-widest text-parchment/[0.45]">
            Projects
          </span>
        </div>

        <div className="p-8 flex flex-col items-center md:items-start justify-center border-r border-b border-parchment/[0.08]">
          <span className="font-display font-bold text-parchment text-4xl md:text-5xl tracking-tight">
            {releasedOrCompleted}
          </span>
          <span className="label-mono mt-1 text-[11px] uppercase tracking-widest text-parchment/[0.45]">
            Released
          </span>
        </div>

        <div className="p-8 flex flex-col items-center md:items-start justify-center border-r border-b border-parchment/[0.08]">
          <span className="font-display font-bold text-parchment text-4xl md:text-5xl tracking-tight">
            {inDevelopment}
          </span>
          <span className="label-mono mt-1 text-[11px] uppercase tracking-widest text-parchment/[0.45]">
            In Dev
          </span>
        </div>

        <div className="p-8 flex flex-col items-center md:items-start justify-center border-r border-b border-parchment/[0.08]">
          <span className="font-display font-bold text-parchment text-4xl md:text-5xl tracking-tight">
            {distinctTechs}
          </span>
          <span className="label-mono mt-1 text-[11px] uppercase tracking-widest text-parchment/[0.45]">
            Techs
          </span>
        </div>
      </div>
    </section>
  );
}