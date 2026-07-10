"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const links = [
  { href: "#about", label: "About", id: "about" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("projects");

  const isHome = pathname === "/";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveId(pathname.startsWith("/projects") ? "projects" : "");
      return;
    }

    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  const navLinks = useMemo(
    () =>
      links.map((link) => ({
        ...link,
        fullHref: `/${link.href}`,
        active: activeId === link.id,
      })),
    [activeId],
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3">
      <div className="mx-auto mt-4 max-w-6xl rounded-[1.75rem] border border-white/15 bg-black/55 px-4 py-3 backdrop-blur-xl md:px-5">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <Image src={siteConfig.logo} alt={siteConfig.shortName} fill className="object-contain p-1.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs uppercase tracking-[0.24em] text-white/85">
                {siteConfig.shortName}
              </p>
              <p className="truncate text-[11px] text-white/45">{siteConfig.agency}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.fullHref}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs transition",
                  link.active ? "text-white" : "text-white/65 hover:text-white",
                )}
              >
                {link.active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-2 text-white md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 grid gap-2 border-t border-white/10 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.fullHref}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm transition",
                      link.active ? "bg-white/10 text-white" : "bg-white/[0.03] text-white/72",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
