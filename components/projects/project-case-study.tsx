import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";
import { getProjectSiblings } from "@/lib/portfolio-data";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ProjectGallery } from "@/components/projects/project-gallery";

type ProjectCaseStudyProps = {
  project: Project;
};

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const { previous, next } = getProjectSiblings(project.slug);

  return (
    <main className="relative overflow-x-clip pb-20 pt-28 md:pt-36">
      <Container className="pb-14">
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/70 backdrop-blur"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.24em] text-white/50">{project.tag}</p>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.02]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
              {project.longDescription}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Client</p>
                <p className="mt-2 text-lg text-white">{project.client}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Year</p>
                <p className="mt-2 text-lg text-white">{project.year}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Focus</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

      <Container className="pb-16">
        <ProjectGallery project={project} />
      </Container>

      <Container className="grid gap-6 pb-16 md:grid-cols-3">
        <Reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-white/45">Project Overview</p>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/68">
            {project.overview.map((point) => (
              <p key={point}>{point}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-white/45">Deliverables</p>
          <div className="mt-5 space-y-3">
            {project.deliverables.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/78"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-white/45">Tools Used</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02] px-4 py-2 text-sm text-white/82"
              >
                {tool}
              </span>
            ))}
          </div>
          {project.videos.length ? (
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-white/72">
              <div className="flex items-center gap-2 text-white/90">
                <Play size={14} />
                Motion asset included
              </div>
              <p className="mt-2">
                This case study includes autoplay motion media to present the campaign in context.
              </p>
            </div>
          ) : null}
        </Reveal>
      </Container>

      <Container className="pb-6">
        <Reveal className="grid gap-4 md:grid-cols-2">
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25 hover:bg-white/[0.05]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/45">Previous Project</p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{previous.shortTitle}</h2>
                  <p className="mt-2 text-sm text-white/62">{previous.tag}</p>
                </div>
                <ArrowLeft size={18} className="text-white/70" />
              </div>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25 hover:bg-white/[0.05]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-white/45">Next Project</p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{next.shortTitle}</h2>
                  <p className="mt-2 text-sm text-white/62">{next.tag}</p>
                </div>
                <ArrowRight size={18} className="text-white/70" />
              </div>
            </Link>
          ) : null}
        </Reveal>

        <Reveal delay={0.08} className="mt-6 flex justify-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
          >
            Start a Project
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </main>
  );
}
