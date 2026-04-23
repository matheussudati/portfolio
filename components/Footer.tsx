"use client";

import { personal } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/60 py-10 dark:border-border-dark/60">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
        <p>
          © {year} {personal.fullName}. Feito com{" "}
          <span className="text-accent">Next.js</span> &{" "}
          <span className="text-accent-cyan">Framer Motion</span>.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:text-fg-darkMuted"
          >
            <i className="bx bxl-github" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:text-fg-darkMuted"
          >
            <i className="bx bxl-linkedin" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="E-mail"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:text-fg-darkMuted"
          >
            <i className="bx bx-envelope" />
          </a>
        </div>
      </div>
    </footer>
  );
}
