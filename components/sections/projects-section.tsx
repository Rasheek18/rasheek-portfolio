import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { featuredProjects, motionReels, projectArchive } from "@/lib/portfolio-data";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProjectsSection() {
  return (
    <Container id="projects" className="py-18 md:py-24">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected visual campaigns and brand systems."
        description="A focused showcase of recent work spanning campaign design, product marketing creatives, and premium storytelling."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.08}>
            <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">{project.tag}</p>
                  <span className="text-xs text-white/45">{project.year}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/85"
                >
                  Case Study
                  <ExternalLink size={14} />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">Additional Works</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Expanded visual archive</h3>
          </div>
          <p className="max-w-xl text-sm text-white/55">
            Supporting campaign frames and brand visuals from the wider portfolio library.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projectArchive.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">{item.category}</p>
                <h4 className="mt-2 text-xl font-semibold text-white">{item.title}</h4>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/45">Motion Library</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Additional video work</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {motionReels.map((reel) => (
            <div
              key={reel.src}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <video
                src={reel.src}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="aspect-video w-full object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-medium text-white/85">{reel.title}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
