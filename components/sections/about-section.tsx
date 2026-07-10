import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <Container id="about" className="py-18 md:py-24">
      <SectionHeading
        eyebrow="About"
        title="Crafting identity-driven digital products."
        description="I blend strategy, engineering, and art direction to turn bold ideas into polished experiences that communicate trust and modernity."
      />

      <Reveal className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:grid-cols-[1.1fr_1fr] md:p-10">
        <div className="space-y-4 text-sm leading-relaxed text-white/70 md:text-base">
          <p>
            My process starts with clarity and intent. Every layout, animation, and interaction is
            designed to guide attention and elevate the brand voice.
          </p>
          <p>
            From campaign visuals to complete web experiences, I focus on results that look
            premium and convert confidently across platforms.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <Image
            src="/assets/profile/Logo.png"
            alt="Rasheek visual identity"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
      </Reveal>
    </Container>
  );
}
