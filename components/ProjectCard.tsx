import Link from "next/link";
import { Button } from "@/components/Button";
import { ArrowRight } from "@/components/icons";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { getProduct } from "@/lib/products";
import { type Project, projectHref, similarBusHref } from "@/lib/projects";

/** A completed project card linking to its detail page. */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  /** Position in the list, shown as "Project 01". */
  index: number;
}) {
  const category = getProduct(project.category);

  return (
    <article className="group/card flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white/[0.02] transition hover:border-line-strong">
      <Link
        href={projectHref(project)}
        aria-label={`View ${project.title}`}
        className="relative block"
      >
        <MediaPlaceholder className="aspect-[16/9] rounded-none border-0 border-b transition group-hover/card:bg-neutral-800" />
        {category ? (
          <span className="absolute top-4 right-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] tracking-wide whitespace-nowrap text-white/80 uppercase backdrop-blur">
            {category.shortName}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-gold uppercase">
          Project {String(index + 1).padStart(2, "0")} · {project.name}
        </p>
        <h3 className="mt-2 font-serif text-xl leading-snug tracking-tight text-ink sm:text-2xl">
          <Link
            href={projectHref(project)}
            className="transition hover:text-brand-bright"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-4">
          {project.specs.slice(0, 4).map((spec) => (
            <div key={spec.label}>
              <dt className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                {spec.label}
              </dt>
              <dd className="mt-0.5 text-sm text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          <Button
            href={projectHref(project)}
            className="group grow px-5 py-2.5"
          >
            View Project
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Button>
          <Button
            href={similarBusHref(project)}
            variant="outline"
            className="grow px-5 py-2.5"
          >
            Request a Similar Bus
          </Button>
        </div>
      </div>
    </article>
  );
}
