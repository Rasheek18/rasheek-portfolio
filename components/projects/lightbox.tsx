"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectMedia } from "@/lib/portfolio-data";

type LightboxProps = {
  items: ProjectMedia[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ items, activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  const item = activeIndex === null ? null : items[activeIndex];

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={onClose}
            className="absolute top-5 right-5 rounded-full border border-white/15 bg-white/8 p-3 text-white/90 transition hover:bg-white/15"
          >
            <X size={18} />
          </button>

          {items.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous media"
                onClick={onPrev}
                className="absolute left-4 rounded-full border border-white/15 bg-white/8 p-3 text-white/90 transition hover:bg-white/15 md:left-6"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next media"
                onClick={onNext}
                className="absolute right-4 rounded-full border border-white/15 bg-white/8 p-3 text-white/90 transition hover:bg-white/15 md:right-6"
              >
                <ChevronRight size={18} />
              </button>
            </>
          ) : null}

          <motion.div
            key={item.src}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#08080c]"
          >
            <div className="relative aspect-[16/10] w-full">
              {item.type === "image" ? (
                <Image src={item.src} alt={item.alt} fill className="object-contain" sizes="100vw" />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  controls
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
