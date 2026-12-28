import type { Metadata } from "next";
import { tr, type Language } from "../data/language";
import "../globals.css";
import "../project-previews.css";
import "../editorial.css";

export function siteMetadata(language: Language): Metadata {
  const title = tr(language, "Luís Diogo — Engenharia Informática", "Luís Diogo — Computer Engineering");
  const description = tr(language,
    "Portefólio de Luís Diogo, estudante de Engenharia Informática na Universidade da Madeira. Projetos, desenvolvimento de software e contacto.",
    "Portfolio of Luís Diogo, a Computer Engineering student at the University of Madeira. Projects, software development and contact."
  );
  return {
    metadataBase: new URL("https://portfolio-oficial-three.vercel.app"),
    title,
    description,
    icons: { icon: "/icon.svg?v=ld" },
    alternates: {
      canonical: language === "en" ? "/" : "/pt",
      languages: { "pt-PT": "/pt", en: "/", "x-default": "/" },
    },
    openGraph: { title, description, type: "website", locale: language === "en" ? "en_GB" : "pt_PT" },
    twitter: { card: "summary", title, description },
  };
}

export function SiteLayout({ children, language }: Readonly<{ children: React.ReactNode; language: Language }>) {
  return (
    <html lang={language === "en" ? "en" : "pt-PT"} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=localStorage.getItem('tema-portefolio');document.documentElement.classList.toggle('dark',t==='escuro'||(t!=='claro'&&matchMedia('(prefers-color-scheme: dark)').matches));}catch(e){}})();" }} />
        {children}
      </body>
    </html>
  );
}
