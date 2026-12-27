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
