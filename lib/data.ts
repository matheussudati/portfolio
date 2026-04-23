import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiHtml5,
  SiCss3,
  SiSpringboot,
  SiOracle,
  SiPostman,
  SiGit,
  SiGithub,
  SiNodedotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { DiScala } from "react-icons/di";
import type { IconType } from "react-icons";

export const personal = {
  name: "Matheus Sudati",
  fullName: "Matheus Henrique Sudati do Amaral",
  role: "Desenvolvedor Full-Stack",
  tagline:
    "Construo interfaces limpas e sistemas robustos com foco em performance, acessibilidade e experiência do usuário.",
  location: "Araraquara, SP — Brasil",
  email: "matheus.henrique.sudati@gmail.com",
  phone: "(16) 99731-5954",
  github: "https://github.com/matheussudati",
  linkedin: "https://www.linkedin.com/in/matheus-sudati/",
  resumeUrl: "/Matheus_Sudati_Curriculo.pdf",
};

export const about = {
  paragraphs: [
    "Desenvolvedor com 1 ano de experiência em projetos Front-end e Back-end, com sólido conhecimento em React, React Native e design de interfaces (UI/UX).",
    "Gosto de resolver problemas complexos, otimizar processos e transformar ideias em produtos intuitivos. Atualmente curso Sistemas de Informação na UNIARA, com conclusão prevista para dezembro de 2026.",
    "Busco ativamente oportunidades como Desenvolvedor Full-Stack para aplicar e expandir minhas competências em projetos desafiadores.",
  ],
  stats: [
    { value: "1+", label: "Ano de experiência" },
    { value: "5+", label: "Tecnologias principais" },
    { value: "2026", label: "Conclusão da graduação" },
    { value: "2", label: "Idiomas" },
  ],
};

export type Skill = {
  name: string;
  icon: IconType;
  color: string;
};

export type SkillCategory = {
  title: string;
  icon: string; // boxicon class
  description: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Linguagens",
    icon: "bx-code-alt",
    description: "Linguagens que uso no dia a dia para construir soluções.",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "PL/SQL", icon: SiOracle, color: "#F80000" },
    ],
  },
  {
    title: "Front-End",
    icon: "bx-palette",
    description:
      "Construção de interfaces modernas, responsivas e acessíveis.",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
    ],
  },
  {
    title: "Back-End",
    icon: "bx-server",
    description:
      "APIs, integrações e regras de negócio com Java e ecossistema web.",
    skills: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "Play Framework", icon: DiScala, color: "#DC322F" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    ],
  },
  {
    title: "Ferramentas & Dados",
    icon: "bx-wrench",
    description: "Bancos de dados, versionamento e produtividade.",
    skills: [
      { name: "Oracle", icon: SiOracle, color: "#F80000" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string; icon: string }[];
  accent: string; // tailwind gradient stops
};

export const projects: Project[] = [
  {
    title: "Dwideo",
    subtitle: "YouTube Video Downloader — Desktop App",
    description:
      "Aplicação desktop para download de vídeos do YouTube, desenvolvida com foco em uma interface limpa, funcional e agradável de usar.",
    highlights: [
      "Estilização completa e arquitetura de UI consistente",
      "Internacionalização (i18n) para múltiplos idiomas",
      "Troca dinâmica de tema entre dark e light",
      "Foco em usabilidade e feedback visual ao usuário",
    ],
    stack: ["TypeScript", "React", "JavaScript"],
    links: [
      {
        label: "Ver no GitHub",
        href: "https://github.com/matheussudati",
        icon: "bxl-github",
      },
    ],
    accent: "from-[#7c5cff] via-[#22d3ee] to-[#7c5cff]",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tech: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Estagiário de Programação",
    company: "Move Mais TAG de Pedágio",
    location: "Araraquara, SP",
    period: "Agosto 2024 — Setembro 2025",
    bullets: [
      "Atuação na resolução de bugs e melhorias contínuas das aplicações da empresa.",
      "Desenvolvimento e integração de um novo sistema de rastreamento (tracking) no site principal, conectado ao banco de dados para coletar interações de usuário.",
      "Colaboração no desenvolvimento de funcionalidades utilizando Java com Spring Boot e PL/SQL.",
    ],
    tech: ["Java", "Spring Boot", "PL/SQL", "JavaScript"],
  },
];

export type EducationItem = {
  course: string;
  institution: string;
  period: string;
  status: string;
};

export const education: EducationItem[] = [
  {
    course: "Sistemas de Informação",
    institution: "UNIARA — Centro Universitário de Araraquara",
    period: "Previsão de Conclusão: Dezembro 2026",
    status: "Em andamento",
  },
];

export const languages = [
  { name: "Português", level: "Nativo", progress: 100 },
  { name: "Inglês", level: "Intermediário", progress: 65 },
];

export const navLinks = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Skills", href: "#skills" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];
