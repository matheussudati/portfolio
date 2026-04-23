"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiSpringboot,
  SiOracle,
  SiHtml5,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { personal } from "@/lib/data";

const floatingIcons = [
  { Icon: SiReact, color: "#61DAFB", x: "8%", y: "18%", delay: 0 },
  { Icon: SiTypescript, color: "#3178C6", x: "88%", y: "22%", delay: 0.3 },
  { Icon: SiJavascript, color: "#F7DF1E", x: "12%", y: "78%", delay: 0.6 },
  { Icon: FaJava, color: "#E76F00", x: "84%", y: "70%", delay: 0.9 },
  { Icon: SiSpringboot, color: "#6DB33F", x: "72%", y: "12%", delay: 1.2 },
  /* Inferior central-direita — longe do headline e do cluster Java/HTML. */
  { Icon: SiOracle, color: "#F80000", x: "68%", y: "90%", delay: 1.5 },
  { Icon: SiHtml5, color: "#E34F26", x: "78%", y: "50%", delay: 1.8 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
        <div className="absolute left-1/2 top-1/3 -z-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]" />
        <div className="absolute right-[10%] top-[60%] -z-10 h-[320px] w-[320px] rounded-full bg-accent-cyan/20 blur-[120px]" />
      </div>

      {floatingIcons.map(({ Icon, color, x, y, delay }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay },
            scale: { duration: 0.8, delay },
            y: {
              duration: 6 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            },
          }}
          className="pointer-events-none absolute hidden md:block"
          style={{ left: x, top: y }}
        >
          <div
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-border/70 bg-bg-soft/80 backdrop-blur-md dark:border-border-dark/70 dark:bg-bg-darkCard/70"
            style={{
              boxShadow: `0 12px 40px ${color}33`,
            }}
          >
            <Icon size={28} color={color} />
          </div>
        </motion.div>
      ))}

      <div className="container-page relative grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Disponível para novas oportunidades
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-xl mt-6"
          >
            Olá, sou{" "}
            <span className="gradient-text">Matheus Sudati</span>
            <br />
            <span className="text-fg-muted dark:text-fg-darkMuted">
              {personal.role}.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-muted"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#projetos" className="btn-primary">
              <i className="bx bx-rocket text-base" />
              Ver projetos
            </a>
            <a href="#contato" className="btn-ghost">
              <i className="bx bx-envelope text-base" />
              Entrar em contato
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-ghost !px-3"
            >
              <i className="bx bxl-github text-lg" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-ghost !px-3"
            >
              <i className="bx bxl-linkedin text-lg" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-fg-muted dark:text-fg-darkMuted"
          >
            <span className="flex items-center gap-2">
              <i className="bx bx-map text-base" />
              {personal.location}
            </span>
            <span className="hidden h-px flex-1 bg-border dark:bg-border-dark sm:block" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm md:block"
        >
          <div className="absolute inset-0 animate-pulse-slow rounded-full bg-gradient-to-br from-accent/40 via-accent-cyan/20 to-transparent blur-3xl" />
          <div className="relative h-full w-full rounded-3xl border border-border bg-bg-soft/60 p-6 backdrop-blur-xl dark:border-border-dark dark:bg-bg-darkCard/60">
            <div className="flex items-center gap-2 border-b border-border pb-3 dark:border-border-dark">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
              <span className="ml-2 font-mono text-xs text-fg-muted dark:text-fg-darkMuted">
                matheus.ts
              </span>
            </div>
            <pre className="mt-4 font-mono text-[13px] leading-relaxed text-fg-muted dark:text-fg-darkMuted">
              <TypedCode />
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-fg-muted dark:text-fg-darkMuted">
          <span className="text-[10px] uppercase tracking-[0.25em]">
            Scroll
          </span>
          <motion.i
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="bx bx-chevron-down text-xl"
          />
        </div>
      </motion.div>
    </section>
  );
}

function TypedCode() {
  const lines = [
    <span key="1">
      <span className="text-[#c586c0]">const</span>{" "}
      <span className="text-[#9cdcfe]">dev</span> = {"{"}
    </span>,
    <span key="2">
      {"  "}
      <span className="text-[#9cdcfe]">name</span>:{" "}
      <span className="text-[#ce9178]">&apos;Matheus Sudati&apos;</span>,
    </span>,
    <span key="3">
      {"  "}
      <span className="text-[#9cdcfe]">role</span>:{" "}
      <span className="text-[#ce9178]">&apos;Full-Stack Dev&apos;</span>,
    </span>,
    <span key="4">
      {"  "}
      <span className="text-[#9cdcfe]">stack</span>: [
      <span className="text-[#ce9178]">
        &apos;React&apos;, &apos;TS&apos;, &apos;Java&apos;
      </span>
      ],
    </span>,
    <span key="5">
      {"  "}
      <span className="text-[#9cdcfe]">focus</span>:{" "}
      <span className="text-[#ce9178]">&apos;UX + performance&apos;</span>,
    </span>,
    <span key="6">
      {"  "}
      <span className="text-[#dcdcaa]">build</span>() {"{"}
    </span>,
    <span key="7">
      {"    "}
      <span className="text-[#c586c0]">return</span>{" "}
      <span className="text-[#ce9178]">&apos;✨ experiências&apos;</span>;
    </span>,
    <span key="8">{"  }"}</span>,
    <span key="9">{"};"}</span>,
  ];

  return (
    <>
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.6 + i * 0.08 }}
        >
          {line}
        </motion.div>
      ))}
    </>
  );
}
