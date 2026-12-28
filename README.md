<img src="docs/readme-banner.svg" width="100%" alt="Luís Diogo — personal portfolio with an animated editorial composition.">

# Luís Diogo · Personal Portfolio

A Computer Engineering student's portfolio showcasing personal and academic projects, skills and contact information.

**[Visit the portfolio](https://portfolio-oficial-three.vercel.app)** · [Author's GitHub](https://github.com/luisdiogo15)

## Technologies

Next.js, React, TypeScript and CSS. Project content is centralised in `app/data/siteContent.ts`, with Portuguese and English translations. The site provides static routes at `/` (English, the default language) and `/pt` (Portuguese); the previous `/en` address redirects to the home page, with the same design and PT/EN language selector. The animated project illustrations are conceptual rather than actual application screenshots: they represent each project's main ideas and functionality. Public repositories are linked from their respective cards; private projects remain private.

## Technical decisions

- Projects and translations share a TypeScript model (`app/data/siteContent.ts`), avoiding duplicated information across languages.
- Static language routes keep addresses shareable; the old `/en` route is redirected through the Next.js configuration.
- The website does not depend on a backend to display content or initiate contact. The conceptual animations are part of the presentation and do not simulate real results.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To validate the project:

```sh
node --test tests/*.test.mjs
npm run lint
npm run build
```

The [content tests](tests/content.test.mjs) check project and link consistency across both languages. The [CI workflow](.github/workflows/ci.yml) runs these tests, the linter and the production build without publishing the website itself.

## Deployment

The frontend can be hosted on Vercel through its GitHub integration. It requires no database, secret configuration or email server. Contact is handled through direct email and professional networks.

The `backend/` directory retains the previous FastAPI and Resend implementation. It is not used by the current website. If the previous service is still deployed, it can be disabled; there is no need to configure or share Resend keys.

## Visual content

The presentation uses a photograph previously used in the Madeira Tourist Guide. The remaining projects are illustrated with conceptual HTML and CSS animations, including Agents ZIG & ZAG. FitTrack displays fictional data only. See the [credits](public/project-media/README.md).
