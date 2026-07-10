"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Expand } from "lucide-react";
import type { Project, ProjectMedia } from "@/lib/portfolio-data";
import { Lightbox } from "@/components/projects/lightbox";

type ProjectGalleryProps = {
  project: Project;
};

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const media = useMemo<ProjectMedia[]>(
    () => [...project.gallery, ...project.videos],
    [project.gallery, project.videos],
  );

  useEffect(() => {
    const elements = cardsRef.current.filter(Boolean);
    if (!elements.length) return;

    const animation = gsap.fromTo(
      elements,
      { opacity: 0, y: 36, clipPath: "inset(18% 0 18% 0 round 28px)" },
      {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0 0% 0 round 28px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
      },
    );

    return () => {
      animation.kill();
    };
  }, [media]);

  const open = (index: number) => setActiveIndex(index);
  const close = () => setActiveIndex(null);
  const previous = () =>
    setActiveIndex((current) => (current === null ? 0 : (current - 1 + media.length) % media.length));
  const next = () => setActiveIndex((current) => (current === null ? 0 : (current + 1) % media.length));

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {media.map((item, index) => (
          <motion.button
            key={item.src}
            ref={(element) => {
              cardsRef.current[index] = element;
            }}
            type="button"
            whileHover={{ y: -6 }}
            onClick={() => open(index)}
            className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] text-left ${
              index % 3 === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div className={`relative ${item.type === "video" ? "aspect-[16/9]" : "aspect-[4/3] md:aspect-[5/4]"}`}>
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              <div className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2 text-xs text-white/90 backdrop-blur">
                <Expand size={14} />
                {item.type === "video" ? "Play full view" : "Open image"}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox items={media} activeIndex={activeIndex} onClose={close} onPrev={previous} onNext={next} />
    </>
  );
}
