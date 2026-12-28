<img src="docs/readme-banner.svg" width="100%" alt="Luís Diogo — Portefólio pessoal; composição editorial animada">

# Luís Diogo · Portefólio

Portefólio pessoal de Engenharia Informática, com projetos pessoais e académicos, competências e contacto.

**[Abrir o portefólio](https://portfolio-oficial-three.vercel.app)** · [GitHub do autor](https://github.com/luisdiogo15)

## Tecnologias

Next.js, React, TypeScript e CSS. O conteúdo dos projetos está centralizado em `app/data/siteContent.ts`, com traduções em português e inglês. O site disponibiliza as rotas estáticas `/` (inglês, idioma principal) e `/pt` (português); o endereço anterior `/en` redireciona para a página inicial, com o mesmo design e seletor PT/EN. As ilustrações animadas dos projetos são conceptuais, não capturas reais das aplicações; representam os conceitos e as funcionalidades de cada projeto. Os repositórios públicos estão ligados nos cartões correspondentes; os projetos privados permanecem privados.

## Executar localmente

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para validar:

```sh
npm run lint
npm run build
```

## Publicação

A interface pode ser alojada na Vercel através da integração com o GitHub. Não necessita de base de dados, configuração de segredos ou servidor de email. O contacto é feito por email direto e pelas redes profissionais.

O diretório `backend/` conserva a implementação anterior de FastAPI e Resend. Não é utilizado pelo novo site. Se o serviço anterior ainda estiver publicado, pode ser desativado; não configurar nem partilhar chaves da Resend sem necessidade.

## Conteúdo visual
A apresentação utiliza uma fotografia já utilizada no Madeira Tourist Guide; os restantes projetos são ilustrados com animações conceptuais em HTML e CSS, incluindo Agentes ZIG & ZAG. O FitTrack contém apenas dados fictícios. Ver [créditos](public/project-media/README.md).
