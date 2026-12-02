import type { ServicePage } from "@/data/servicePages";

/**
 * The process as an editing timeline with two tracks: what the client brings
 * and what I do. The order is a real sequence, which is what earns the ruler.
 * On phones each step stacks its two tracks instead of scrolling sideways.
 */
export default function StepTimeline({ steps }: { steps: ServicePage["steps"] }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-bg-2">
      <div aria-hidden className="timeline-ruler h-7 border-b border-line" />
      <ol className="grid gap-1.5 p-1.5 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="grid gap-1.5 lg:row-span-3 lg:grid-rows-subgrid">
            <h3 className="px-4 pb-2 pt-4 font-display text-xl font-semibold text-fg">
              <span className="text-ember">{i + 1}.</span> {s.title}
            </h3>
            <div className="rounded-[4px] border-t-[3px] bg-surface p-4" style={{ borderTopColor: "var(--color-ember)" }}>
              <p className="text-sm font-medium text-ember-3">Sizden</p>
              <p className="mt-1 leading-relaxed text-fg/90">{s.client}</p>
            </div>
            <div className="rounded-[4px] border-t-[3px] bg-surface p-4" style={{ borderTopColor: "var(--color-norse)" }}>
              <p className="text-sm font-medium text-norse-2">Benden</p>
              <p className="mt-1 leading-relaxed text-fg/90">{s.me}</p>
            </div>
          </li>
        ))}
      </ol>
      {/* Settles on the first cut, between step one and step two. */}
      <span
        aria-hidden
        className="timeline-playhead hidden lg:block"
        style={{ ["--cut" as string]: `${100 / steps.length}%` }}
      />
    </div>
  );
}
