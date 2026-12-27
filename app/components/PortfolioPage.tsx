import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { NavBar } from "./NavBar";
import { Projects } from "./Projects";
import { ScrollMotion } from "./ScrollMotion";
import type { Language } from "../data/language";

export function PortfolioPage({ language }: { language: Language }) {
  return (
    <>
      <NavBar language={language} />
      <main>
        <Hero language={language} />
        <Projects language={language} />
        <About language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <ScrollMotion />
    </>
  );
}
