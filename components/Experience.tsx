"use client";

import { motion } from "framer-motion";
import { education, experiences } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Trajetória"
          title="Experiência profissional & formação."
          description="Uma linha do tempo do que tenho construído e aprendido."
        />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fg-muted dark:text-fg-darkMuted">
              <i className="bx bx-briefcase text-base text-accent" />
              Experiência
            </h3>
            <div className="relative space-y-6 pl-6">
              <span className="absolute left-[9px] top-1 bottom-1 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent" />
              {experiences.map((exp, i) => (
                <motion.article
                  key={exp.role + exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative card p-5"
                >
                  <span className="absolute -left-[24px] top-6 flex h-4 w-4 items-center justify-center">
                    <span className="absolute inset-0 rounded-full bg-accent/30 blur-sm" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg dark:ring-bg-dark" />
                  </span>
                  <header className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold">{exp.role}</h4>
                      <p className="text-sm text-accent">{exp.company}</p>
                    </div>
                    <span className="chip !text-[10px]">
                      <i className="bx bx-calendar" />
                      {exp.period}
                    </span>
                  </header>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                    <i className="bx bx-map-pin" />
                    {exp.location}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <i className="bx bx-right-arrow-alt mt-0.5 text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fg-muted dark:text-fg-darkMuted">
              <i className="bx bx-book text-base text-accent" />
              Formação
            </h3>
            <div className="relative space-y-6 pl-6">
              <span className="absolute left-[9px] top-1 bottom-1 w-px bg-gradient-to-b from-accent-cyan via-accent-cyan/40 to-transparent" />
              {education.map((ed, i) => (
                <motion.article
                  key={ed.course}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative card p-5"
                >
                  <span className="absolute -left-[24px] top-6 flex h-4 w-4 items-center justify-center">
                    <span className="absolute inset-0 rounded-full bg-accent-cyan/30 blur-sm" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-accent-cyan ring-4 ring-bg dark:ring-bg-dark" />
                  </span>
                  <header className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold">{ed.course}</h4>
                      <p className="text-sm text-accent-cyan">
                        {ed.institution}
                      </p>
                    </div>
                    <span className="chip !text-[10px]">{ed.status}</span>
                  </header>
                  <p className="mt-2 text-sm text-muted">{ed.period}</p>
                </motion.article>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative card p-5"
              >
                <span className="absolute -left-[24px] top-6 flex h-4 w-4 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-accent-cyan/20 blur-sm" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-accent-cyan/60 ring-4 ring-bg dark:ring-bg-dark" />
                </span>
                <h4 className="flex items-center gap-2 font-semibold">
                  <i className="bx bx-target-lock text-accent-cyan" />
                  Próximo passo
                </h4>
                <p className="mt-2 text-sm text-muted">
                  Em busca de uma posição como desenvolvedor Full-Stack para
                  aplicar o que aprendi e crescer em projetos desafiadores.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
