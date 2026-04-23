"use client";

import { motion } from "framer-motion";
import { about, personal } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-page grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Sobre mim"
            title="Desenvolvedor curioso, focado em entregar valor real."
          />

          <div className="space-y-5 text-base leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <i className="bx bx-download text-base" />
              Baixar currículo
            </a>
            <a href="#contato" className="btn-primary">
              <i className="bx bx-coffee text-base" />
              Vamos conversar
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-4 self-start"
        >
          {about.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="card hover-glow group relative p-5"
            >
              <div className="glow-ring" />
              <div className="relative">
                <div className="text-3xl font-semibold tracking-tight">
                  <span className="gradient-text">{s.value}</span>
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.16em] text-fg-muted dark:text-fg-darkMuted">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="card col-span-2 p-5"
          >
            <div className="mb-3 flex items-center gap-2 text-sm font-medium">
              <i className="bx bx-globe text-lg text-accent" />
              Idiomas
            </div>
            <div className="space-y-3">
              {[
                { name: "Português", level: "Nativo", pct: 100 },
                { name: "Inglês", level: "Intermediário", pct: 65 },
              ].map((l, i) => (
                <div key={l.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-fg-muted dark:text-fg-darkMuted">
                      {l.level}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60 dark:bg-border-dark/60">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: 0.5 + i * 0.2,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-cyan"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
