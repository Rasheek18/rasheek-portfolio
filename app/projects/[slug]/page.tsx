import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/sections/site-nav";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { featuredProjects, getProjectBySlug } from "@/lib/portfolio-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Rasheek",
    };
  }

  return {
    title: `${project.shortTitle} | Rasheek`,
    description: project.longDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <SmoothScrollProvider>
      <SiteNav />
      <ProjectCaseStudy project={project} />
    </SmoothScrollProvider>
  );
}
