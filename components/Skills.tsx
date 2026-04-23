"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Stack & Ferramentas"
          title="Tecnologias que utilizo para construir experiências completas."
          description="Do design de interfaces aos serviços de back-end, trabalho com um conjunto coeso de ferramentas para entregar produtos consistentes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, idx) => (
            <motion.article
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="card hover-glow group relative p-6"
            >
              <div className="glow-ring" />
              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent-cyan/15 text-accent">
                      <i className={`bx ${cat.icon} text-2xl`} />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {cat.description}
                    </p>
                  </div>
                  <span className="chip shrink-0 whitespace-nowrap !text-[10px]">
                    {cat.skills.length} itens
                  </span>
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
                  {cat.skills.map((skill, i) => {
                    const Icon = skill.icon;
                    return (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: idx * 0.08 + i * 0.05,
                        }}
                        whileHover={{ y: -3 }}
                        className="group/item relative flex items-center gap-3 rounded-xl border border-border/70 bg-bg/60 px-3 py-2.5 transition-colors hover:border-accent/50 dark:border-border-dark/70 dark:bg-bg-dark/40"
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            background: `${skill.color}18`,
                          }}
                        >
                          <Icon size={20} color={skill.color} />
                        </span>
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
