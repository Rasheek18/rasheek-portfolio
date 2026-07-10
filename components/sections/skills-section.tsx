import { FaFigma, FaReact } from "react-icons/fa";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import { Code2 } from "lucide-react";
import { skills } from "@/lib/portfolio-data";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const stackIcons = [FaFigma, FaReact, FaHtml5, FaCss3Alt, Code2];

export function SkillsSection() {
  return (
    <Container id="skills" className="py-18 md:py-24">
      <SectionHeading
        eyebrow="Skills"
        title="Built at the intersection of design and engineering."
        description="The toolkit I use to ship expressive digital products with speed, consistency, and premium craft."
      />

      <Reveal className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-white/70">
          {stackIcons.map((Icon, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/10 bg-black/30 p-3 text-lg text-white/80"
            >
              <Icon />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.02] px-4 py-2 text-sm text-white/80"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}
