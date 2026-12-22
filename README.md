# Meet Katlana · Developer Portfolio

[Live portfolio](https://meet-katlana-portfolio.vercel.app/) · [Résumé (PDF)](https://meet-katlana-portfolio.vercel.app/Meet_Katlana_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/meet-katlana-a3b808330/) · [Email](mailto:meetkatlana7@gmail.com)

I’m a Computer Science Engineering student at Mandsaur University, graduating in 2028. I’m interested in Java backend development and looking for software engineering internships.

This repository contains the source code for my portfolio. I built the site with **React, TypeScript, Vite and CSS** and deployed it on **Vercel**.

## Featured projects

### StudyWise

A placement preparation app where students can choose a quiz topic and difficulty, track their progress over time, and ask an AI coach for explanations.

**Built with** React, Node.js and PostgreSQL

[Try StudyWise](https://study-wise-nu.vercel.app/) · [View source](https://github.com/meetkatlana/StudyWise)

### Core Java Projects

Four console applications that separate menu handling from application logic.

| Application | Implementation focus |
| --- | --- |
| Student Management | Managing records and checking for duplicate IDs |
| Bank Management | Handling withdrawals and transfers with a custom exception for insufficient funds |
| Library Management | Tracking book availability with a `HashMap` and an enum |
| PizzaShop | Using inheritance to model pizza orders and calculate bills |

[View the Java projects](https://github.com/meetkatlana/Java_Projects)

## Experience and achievements

- **Infosys Springboard · Internship 7.0 (B1)** — From June 28 to August 30, 2026, I worked on a skill gap analysis assignment using Java, Spring Boot, REST APIs and PostgreSQL. [View certificate (PDF)](https://meet-katlana-portfolio.vercel.app/Certificate.pdf)
- **IIT Delhi Blueprint 6.0 · Top 8 in the Sustainability, Energy and Environment track** — My teammate and I presented ScopeGuard, a simulator that estimates how engineering requirement changes affect costs, timelines, risks and dependencies.

## Run the portfolio locally

Use Node.js 22.12 or later and npm. The portfolio runs as a static site and needs no API keys or database connection.

```sh
git clone https://github.com/meetkatlana/meet-katlana-portfolio.git
cd meet-katlana-portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Run TypeScript checks and build the site into `dist/` |
| `npm run preview` | Serve the production build locally after running the build command |

## Update the site

- **Content and links** — Edit `src/main.tsx`.
- **Layout and responsive styles** — Edit `src/style.css`.
- **Email copy button** — Edit `src/ui.js`.
- **Page title and social metadata** — Edit `index.html`.
- **Documents** — Replace `public/Meet_Katlana_Resume.pdf` or `public/Certificate.pdf`. Keep the filenames and capitalization unchanged so existing links continue to work.

Files in `public/` are accessible to anyone after deployment. Review documents for personal information before publishing.

## Deployment

The Vercel project uses the **Vite** preset, the repository root as the project directory, `npm run build` as the build command and `dist` as the output directory.

After pushing changes to `main`, check the [live site](https://meet-katlana-portfolio.vercel.app/) and test both PDF downloads.
