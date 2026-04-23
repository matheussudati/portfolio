import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "boxicons/css/boxicons.min.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Matheus Sudati — Desenvolvedor Full-Stack",
  description:
    "Portfólio de Matheus Henrique Sudati do Amaral — Desenvolvedor Full-Stack especializado em React, React Native, TypeScript, Java e Spring Boot.",
  keywords: [
    "Matheus Sudati",
    "Desenvolvedor",
    "Full-Stack",
    "React",
    "React Native",
    "TypeScript",
    "Java",
    "Spring Boot",
    "Portfólio",
  ],
  authors: [{ name: "Matheus Henrique Sudati do Amaral" }],
  openGraph: {
    title: "Matheus Sudati — Desenvolvedor Full-Stack",
    description:
      "Portfólio profissional de Matheus Sudati, desenvolvedor Full-Stack.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
