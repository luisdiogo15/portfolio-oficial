export type Project = {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  status: string;
  details: string;
  url?: string;
  visual: "fittrack" | "madeira" | "game" | "football" | "market" | "airport" | "clinic" | "portfolio";
};

export const links = {
  github: "https://github.com/luisdiogo15",
  linkedin: "https://www.linkedin.com/in/lu%C3%ADs-sousa-a10a863b5/",
  email: "skytek634@gmail.com",
};

export const featured: Project[] = [
  {
    title: "FitTrack",
    subtitle: "Treino, em evolução.",
    description: "Uma aplicação pessoal para organizar treinos, registar séries, repetições, cargas e descansos e acompanhar o progresso ao longo do tempo, pensada para o iPhone.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "IndexedDB", "Docker"],
    status: "Em desenvolvimento · Piloto privado",
    details: "O projeto explora uma arquitetura full-stack com PWA, funcionamento offline e testes automatizados. Os dados e o código não estão disponíveis publicamente.",
    visual: "fittrack",
  },
  {
    title: "Madeira Tourist Guide",
    subtitle: "Explorar a ilha de outra forma.",
    description: "Um planeador turístico desenvolvido em colaboração com Rodrigo Abreu, para criar roteiros na Madeira adaptados à duração da viagem, aos interesses e ao transporte.",
    stack: ["JavaScript", "HTML", "CSS", "Docker"],
    status: "Em desenvolvimento · Projeto colaborativo",
    details: "O protótipo suporta cinco idiomas. O objetivo é transformar informação dispersa sobre a ilha num itinerário simples e útil. O código permanece privado.",
    visual: "madeira",
  },
];

export const academic: Project[] = [
  {
    title: "Agentes ZIG & ZAG",
    subtitle: "Jogo de plataformas cooperativo",
    description: "Jogo local a dois jogadores, com três níveis e mecânicas que exigem cooperação.",
    stack: ["Java", "Greenfoot"],
    status: "Projeto académico · Código público",
    details: "Inclui movimento, salto, gravidade, progressão de níveis e gestão de vidas.",
    url: "https://github.com/luisdiogo15/projeto_poo_1",
    visual: "game",
  },
  {
    title: "SuperEDA",
    subtitle: "Simulador de supermercado",
    description: "Gestão de stock, setores, campanhas, armazém e vendas, utilizando estruturas de dados em C++.",
    stack: ["C++", "Listas ligadas", "BST"],
    status: "Projeto académico · Código público",
    details: "Em grupo, trabalhei na simulação por ciclos, registo de vendas em árvores de pesquisa binária e controlo do programa.",
    url: "https://github.com/luisdiogo15/EDA_Projeto2_SuperEDA",
    visual: "market",
  },
  {
    title: "EDA FC",
    subtitle: "Gestão de um clube de futebol",
    description: "Simulação de plantel, tática, jornadas e gestão de uma equipa durante a época.",
    stack: ["C++", "Arrays dinâmicos", "Ficheiros"],
    status: "Projeto académico · Código público",
    details: "Em grupo, trabalhei nas estruturas de dados, operações sobre arrays dinâmicos e funções auxiliares.",
    url: "https://github.com/luisdiogo15/EDA_Cpp",
    visual: "football",
  },
  {
    title: "Simulador de Aeroporto",
    subtitle: "Simulação orientada a objetos",
    description: "Aplicação Java em grupo para simular aviões, voos, pistas e portas de embarque.",
    stack: ["Java", "POO"],
    status: "Projeto académico · Código privado",
    details: "Projeto de programação orientada a objetos, centrado na organização das entidades e das regras de simulação.",
    visual: "airport",
  },
  {
    title: "Gestão de clínica pediátrica",
    subtitle: "Aplicação web com base de dados",
    description: "Projeto em grupo para gerir registos e avaliações com uma base de dados relacional.",
    stack: ["PHP", "MariaDB", "Docker"],
    status: "Projeto académico · Código privado",
    details: "Aplicação desenvolvida no contexto de sistemas de gestão de bases de dados.",
    visual: "clinic",
  },
  {
    title: "Portefólio pessoal",
    subtitle: "Este site",
    description: "Um espaço para documentar o meu percurso, mostrar projetos e estabelecer contacto.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    status: "Projeto pessoal · Código público",
    details: "Interface responsiva, conteúdo centralizado, temas claro e escuro, sem necessidade de um servidor de email para navegar ou estabelecer contacto.",
    url: "https://github.com/luisdiogo15/portfolio-oficial",
    visual: "portfolio",
  },
];

export const skills = [
  { title: "Linguagens", items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "PHP", "SQL"] },
  { title: "Desenvolvimento web", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "FastAPI"] },
  { title: "Dados e infraestrutura", items: ["PostgreSQL", "MariaDB", "IndexedDB", "Docker", "Git", "GitHub"] },
];

type ProjectTranslation = Pick<Project, "title" | "subtitle" | "description" | "status" | "details">;

const projectEnglish: Record<Project["visual"], ProjectTranslation> = {
  fittrack: {
    title: "FitTrack",
    subtitle: "Training, in progress.",
    description: "A personal iPhone-focused app for organising workouts, logging sets, reps, weights and rest periods, and tracking progress over time.",
    status: "In development · Private pilot",
    details: "The project explores a full-stack architecture, a PWA, offline functionality and automated tests. The data and source code are not publicly available.",
  },
  madeira: {
    title: "Madeira Tourist Guide",
    subtitle: "A different way to explore the island.",
    description: "A travel planner developed with Rodrigo Abreu to create Madeira itineraries tailored to trip duration, interests and transport.",
    status: "In development · Collaborative project",
    details: "The prototype supports five languages. The goal is to turn scattered information about the island into a simple, useful itinerary. The source code remains private.",
  },
  game: {
    title: "Agents ZIG & ZAG",
    subtitle: "Cooperative platform game",
    description: "A local two-player game with three levels and mechanics that require cooperation.",
    status: "Academic project · Public source code",
    details: "Includes movement, jumping, gravity, level progression and life management.",
  },
  market: {
    title: "SuperEDA",
    subtitle: "Supermarket simulator",
    description: "Stock, department, promotion, warehouse and sales management using data structures in C++.",
    status: "Academic project · Public source code",
    details: "As part of a team, I worked on cycle-based simulation, recording sales in binary search trees and program control.",
  },
  football: {
    title: "EDA FC",
    subtitle: "Football club management",
    description: "Simulation of a squad, tactics, fixtures and team management throughout the season.",
    status: "Academic project · Public source code",
    details: "As part of a team, I worked on data structures, dynamic array operations and utility functions.",
  },
  airport: {
    title: "Airport Simulator",
    subtitle: "Object-oriented simulation",
    description: "A team-built Java application simulating aircraft, flights, runways and boarding gates.",
    status: "Academic project · Private source code",
    details: "An object-oriented programming project focused on organising entities and simulation rules.",
  },
  clinic: {
    title: "Paediatric Clinic Management",
    subtitle: "Database-backed web application",
    description: "A team project for managing records and assessments using a relational database.",
    status: "Academic project · Private source code",
    details: "An application developed for a database management systems course.",
  },
  portfolio: {
    title: "Personal Portfolio",
    subtitle: "This website",
    description: "A space to document my journey, showcase projects and connect with others.",
    status: "Personal project · Public source code",
    details: "Responsive interface, centralised content, light and dark themes, with no email server required to browse or get in touch.",
  },
};

export function localiseProject(project: Project, language: import("./language").Language): Project {
  if (language === "pt") return project;
  return {
    ...project,
    ...projectEnglish[project.visual],
    stack: project.stack.map(tech => ({ "Listas ligadas": "Linked lists", "Arrays dinâmicos": "Dynamic arrays", "Ficheiros": "Files", "POO": "OOP" } as Record<string, string>)[tech] ?? tech),
  };
}

export function localiseSkills(language: import("./language").Language) {
  const titles = ["Languages", "Web development", "Data and infrastructure"];
  return skills.map((group, i) => ({ ...group, title: language === "en" ? titles[i] : group.title }));
}
