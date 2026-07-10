"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";

export function HeroSection() {
  const glowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!glowRef.current || !headlineRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(
      glowRef.current,
      { scale: 0.85, opacity: 0.35 },
      { scale: 1.1, opacity: 0.8, duration: 1.2, ease: "power2.out" },
    ).fromTo(
      headlineRef.current,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      "-=0.8",
    );
  }, []);

  return (
    <Container className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div
        ref={glowRef}
        className="pointer-events-none absolute -top-10 right-0 h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(125,140,255,0.45)_0%,_rgba(16,16,20,0)_68%)] blur-2xl md:h-72 md:w-72"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur"
      >
        <Sparkles size={14} className="text-indigo-300" />
        Senior Frontend Engineer & Creative Director
      </motion.div>

      <h1
        ref={headlineRef}
        className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.05]"
      >
        Designing digital experiences that feel cinematic, premium, and built to perform.
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
        I craft modern brand and web experiences with the precision of product design and the
        emotion of visual storytelling.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Explore Projects
          <ArrowUpRight size={16} />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/10"
        >
          Let&apos;s Collaborate
        </a>
      </div>
    </Container>
  );
}
