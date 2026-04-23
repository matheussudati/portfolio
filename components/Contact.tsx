"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

const contactItems = [
  {
    icon: "bx-envelope",
    label: "E-mail",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: "bxl-whatsapp",
    label: "WhatsApp",
    value: personal.phone,
    href: `https://wa.me/5516997315954`,
  },
  {
    icon: "bxl-linkedin",
    label: "LinkedIn",
    value: "matheus-sudati",
    href: personal.linkedin,
  },
  {
    icon: "bxl-github",
    label: "GitHub",
    value: "matheussudati",
    href: personal.github,
  },
];

export function Contact() {
  return (
    <section id="contato" className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-bg-soft via-bg-soft to-bg-soft p-8 md:p-14 dark:border-border-dark dark:from-bg-darkCard dark:via-bg-darkCard dark:to-bg-darkSoft">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/25 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-accent-cyan/20 blur-[120px]" />

          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="Contato"
                title="Vamos construir algo juntos."
                description="Aberto a oportunidades full-stack, front-end ou projetos freelance. Prometo responder rápido."
              />

              <ul className="grid gap-3 sm:grid-cols-2">
                {contactItems.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-bg/60 p-4 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_14px_40px_rgba(124,92,255,0.15)] dark:border-border-dark/70 dark:bg-bg-dark/40"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <i className={`bx ${item.icon} text-xl`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] uppercase tracking-[0.18em] text-fg-muted dark:text-fg-darkMuted">
                          {item.label}
                        </div>
                        <div className="truncate text-sm font-medium">
                          {item.value}
                        </div>
                      </div>
                      <i className="bx bx-right-arrow-alt text-xl text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-accent dark:text-fg-darkMuted" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              action={`mailto:${personal.email}`}
              method="post"
              encType="text/plain"
              className="card relative p-6 md:p-8"
            >
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <i className="bx bx-message-detail text-accent" />
                Envie uma mensagem
              </h3>
              <p className="mt-1 text-sm text-muted">
                Preencha e abrirei no seu cliente de e-mail.
              </p>

              <div className="mt-6 grid gap-4">
                <Field
                  name="name"
                  label="Nome"
                  placeholder="Seu nome completo"
                  icon="bx-user"
                />
                <Field
                  name="email"
                  label="E-mail"
                  type="email"
                  placeholder="voce@empresa.com"
                  icon="bx-envelope"
                />
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-fg-muted dark:text-fg-darkMuted">
                    Mensagem
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Sobre o que gostaria de conversar?"
                    className="w-full resize-none rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-fg-muted/70 focus:border-accent dark:border-border-dark dark:bg-bg-dark/40 dark:placeholder:text-fg-darkMuted/70"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <i className="bx bx-send text-base" />
                  Enviar mensagem
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  icon,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  icon: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-fg-muted dark:text-fg-darkMuted">
        {label}
      </label>
      <div className="relative">
        <i
          className={`bx ${icon} pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-fg-muted dark:text-fg-darkMuted`}
        />
        <input
          type={type}
          name={name}
          required
          placeholder={placeholder}
          className="w-full rounded-xl border border-border bg-bg/60 py-3 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-fg-muted/70 focus:border-accent dark:border-border-dark dark:bg-bg-dark/40 dark:placeholder:text-fg-darkMuted/70"
        />
      </div>
    </div>
  );
}
