# Shanif Nadeem: Portfolio

My portfolio website. I'm an AI and full-stack engineer, and I build AI agents, automations and web apps.

**Live site:** https://shanifsheikh18.github.io/Portfolio/

## Projects on the site

- **Scopenote:** an AI agent that writes insurance claim reports from voice notes and photos
- **Haven Estates:** a property site with AI search and a chatbot, run by one n8n workflow
- **Architect.ai:** a floor-plan editor in the browser that you can also edit by typing

## Built with

[Astro](https://astro.build), TypeScript and Tailwind CSS.

## Run it on your computer

You need Node.js 22.23.4 or newer, and Yarn.

```bash
yarn install
yarn dev
```

Then open http://localhost:4321/Portfolio/

| Command | What it does |
| --- | --- |
| `yarn dev` | Starts the site for editing |
| `yarn build` | Checks the code and builds the site into `dist/` |
| `yarn preview` | Shows the built site |

## Where to change things

| File | What is in it |
| --- | --- |
| `src/data/profile.ts` | Bio, experience, skills and links |
| `src/data/projects.ts` | Case studies |
| `src/data/site.ts` | Services, process and FAQ |

Every push to `main` publishes the site to GitHub Pages.
