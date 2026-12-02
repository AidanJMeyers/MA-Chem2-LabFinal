# CHML 1046 — General Chemistry II Lab Final · Study Dashboard

Interactive study guide for the cumulative CHML 1046 lab final (Eastern Florida State College, Fall 2026).
Built from the course lab manual (*Chemical Explorations*, CHML 1046) and the Fall 2026 syllabus/schedule.

**Live site:** https://aidanjmeyers.github.io/MA-Chem2-LabFinal/

## What's inside

| Tab | Contents |
|---|---|
| Start Here | Exam format from the syllabus, a plan for the night before, labs-at-a-glance table, cumulative formula sheet, periodic table |
| Safety + Exp 1–9, 11–13 | Per lab: **Study Guide** (blocks that start with the manual page, then teaching, worked calculations and diagrams), **Key Review** (vocab, equations, methods), **Practice Questions** (MCQ + calculations + free response, like the weekly quizzes) |
| Practice Lab Final | 52 cumulative questions: Part I multiple choice · Part II short answer & calculations · Part III essay (optional 120-min timer, score breakdown by lab) |
| Review Later | Every note you saved on a block or question, exportable as Markdown |

Exp 10 in the manual is a self-reflection sheet and is not on the syllabus schedule, so it is not covered.

Question types: multiple choice, true/false, fill-in, and calculations are auto-graded (calculations within a stated
tolerance). For short-answer and essay questions you write your answer, reveal a model answer with key points, and grade
yourself.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
```

Stack: Vite 5 + React 18 + Tailwind 3. Progress is stored in `window.storage` when available, otherwise
`localStorage` (namespaced so it doesn't collide with other dashboards on the same GitHub Pages origin).

## Source images

`images/` holds page-region renders of the lab manual's figures and tables (see `images/MANIFEST.md`);
`public/images/` is the copy served by the site.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
One-time setup: **Settings → Pages → Source: GitHub Actions**.
