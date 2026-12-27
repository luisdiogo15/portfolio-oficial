import type { Metadata } from "next";
import "./globals.css";
import "./project-previews.css";

const title = "Luís Diogo — Engenharia Informática";
const description = "Portefólio de Luís Diogo, estudante de Engenharia Informática na Universidade da Madeira. Projetos, desenvolvimento de software e contacto.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-oficial-three.vercel.app"),
  title,
  description,
  icons: { icon: "/icon.svg" },
  openGraph: { title, description, type: "website", locale: "pt_PT" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=localStorage.getItem('tema-portefolio');document.documentElement.classList.toggle('dark',t==='escuro'||(t!=='claro'&&matchMedia('(prefers-color-scheme: dark)').matches));}catch(e){}})();" }} />
        {children}
      </body>
    </html>
  );
}
