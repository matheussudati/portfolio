"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projetos"
          title="Trabalhos recentes que mostram como eu resolvo problemas."
          description="Seleção de projetos pessoais e profissionais. Mais em breve."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="card hover-glow group relative col-span-full overflow-hidden p-0"
            >
              <div className="glow-ring" />
              <div className="grid md:grid-cols-[1.1fr_1fr]">
                <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden border-b border-border/70 bg-gradient-to-br p-10 dark:border-border-dark/70 md:border-b-0 md:border-r">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-20`}
                  />
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-bg-dark/80 text-white shadow-[0_20px_60px_rgba(124,92,255,0.45)] dark:bg-bg-darkCard">
                        <i className="bx bx-play-circle text-3xl" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-[0.18em] text-fg-muted dark:text-fg-darkMuted">
                          Case de estudo
                        </div>
                        <div className="font-mono text-sm">
                          <span className="gradient-text">{p.title}.app</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-2">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.06 }}
                          className="h-10 rounded-lg border border-white/10 bg-white/5 backdrop-blur"
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="p-8">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="chip !text-[10px]">
                      <i className="bx bx-desktop" />
                      Desktop App
                    </span>
                    <span className="chip !text-[10px]">
                      <i className="bx bx-code-block" />
                      Open project
                    </span>
                  </div>

                  <h3 className="heading-md">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.subtitle}</p>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {p.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <i className="bx bx-check-circle mt-0.5 text-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <i className={`bx ${l.icon} text-base`} />
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card col-span-full flex flex-col items-center gap-3 p-10 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <i className="bx bx-rocket text-2xl" />
            </div>
            <h3 className="heading-md">Novos projetos em construção</h3>
            <p className="max-w-md text-sm text-muted">
              Estou sempre trabalhando em algo novo. Acompanhe meu GitHub ou
              entre em contato para conversarmos sobre uma parceria.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
