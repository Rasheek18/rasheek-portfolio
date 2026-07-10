import { Mail, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <Container id="contact" className="py-18 md:py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s create something impossible to ignore."
        description="Open for freelance collaborations, brand campaigns, and frontend product partnerships."
      />

      <Reveal className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 md:p-10">
        <div className="grid gap-4 md:grid-cols-2">
          <a
            href="mailto:rasheekbasha@gmail.com"
            className="group rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-white/30"
          >
            <div className="mb-4 inline-flex rounded-lg bg-white/10 p-2 text-white/80">
              <Mail size={18} />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">Email</p>
            <p className="mt-2 text-lg font-medium text-white">rasheekbasha@gmail.com</p>
          </a>
          <a
            href="tel:+919633176353"
            className="group rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-white/30"
          >
            <div className="mb-4 inline-flex rounded-lg bg-white/10 p-2 text-white/80">
              <PhoneCall size={18} />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">Phone</p>
            <p className="mt-2 text-lg font-medium text-white">
  +91 9633176353
</p>
          </a>
        </div>
      </Reveal>
    </Container>
  );
}
