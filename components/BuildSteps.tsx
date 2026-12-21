import { manufacturingSteps } from "@/lib/site";

/** Compact numbered timeline of the manufacturing process. */
export function BuildSteps() {
  return (
    <ol className="relative space-y-5 border-l border-line pl-6">
      {manufacturingSteps.map((step, index) => (
        <li key={step.title} className="relative">
          <span className="absolute top-0.5 -left-[2.15rem] grid h-5 w-5 place-items-center rounded-full border border-brand/50 bg-background font-mono text-[10px] text-brand-bright">
            {index + 1}
          </span>
          <p className="text-sm font-medium text-ink">{step.title}</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
