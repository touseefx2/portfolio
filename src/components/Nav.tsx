"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`flex w-full max-w-3xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ${
          scrolled
            ? "border-line bg-bg/70 shadow-[0_8px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 pl-2 text-sm font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-bold text-[#04130d]">
            TA
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="flex items-center gap-1 text-sm text-muted">
          {links.map((l) => (
            <li key={l.href} className="hidden md:block">
              <a href={l.href} className="rounded-full px-3 py-1.5 transition-colors hover:bg-white/5 hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-1 rounded-full bg-fg px-4 py-1.5 font-medium text-bg transition-transform hover:scale-[1.03]"
            >
              Hire me
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
