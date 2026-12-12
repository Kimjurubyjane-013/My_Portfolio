# Jue Hnin Pwint Tun — Personal Developer Portfolio

Personal developer portfolio for **Jue Hnin Pwint Tun**, Computer Science Student at the **University of Information Technology (UIT)** and **Aspiring Software Systems Engineer**.

## Technology Stack

- **Framework**: Vue 3 (`<script setup lang="ts">`)
- **Build Tool**: Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS design tokens, dark/light theme support)
- **Icons**: Lucide Icons (`lucide-vue-next`)

## Features

- **Hero & About**: UIT academic standing (`Bachelor of Information Technology`, `2024–2028`, `GPA: 3.93 / 4.0`), career direction, and downloadable CV (`public/Jue_Hnin_Pwint_Tun_CV.pdf`).
- **Experience & Selections**: Completed virtual ML & Data Science internship at Datheon (with redacted offer letter and scorecard records) and selection for the KBZ Hackathon Bootcamp.
- **Technical Skills**: Six organized categories (Programming Languages, Software Development, AI & Data Science, Cloud & DevOps, Systems & Networking, Tools & Platforms) with a compact homepage preview and dedicated Skills page (`#/skills`).
- **Interactive Projects Showcase**: Real-time search across title, description, and technologies, combined status/language/category filters, project detail modal with focus trapping, and cached public GitHub repository integration with static fallback.
- **Certificates & Learning**: Dedicated Certificate Gallery (`#/certificates`), redacted Internship Records (`#/internship`), and a Currently Learning section (`AWS SAA Course`, `AWS Skill Builder`, `DevOps & Cloud`, `Agentic AI Engineering`).
- **Accessibility & Responsive Design**: Keyboard-accessible modals (`Escape`, `Tab`/`Shift+Tab` focus trap, focus restoration), `Skip to main content` link, `prefers-reduced-motion` support, and verified layouts from `360px` to `1440px`.

## Project Structure

```text
C:\My_Portfolio
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── Jue_Hnin_Pwint_Tun_CV.pdf
│   ├── favicon.svg
│   └── assets/
│       ├── developer-avatar.svg
│       ├── certificates/
│       ├── internship/
│       └── projects/
└── src/
    ├── App.vue
    ├── main.ts
    ├── style.css
    ├── components/
    │   ├── visuals/
    │   └── *.vue
    ├── composables/
    ├── data/
    └── utils/
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the local development server (`http://localhost:5173/`):

```bash
npm run dev
```

Run TypeScript validation:

```bash
npx vue-tsc -b --noEmit
```

Build for production:

```bash
npm run build
```

## Deployment

- **Planned Hosting Target**: Vercel (not yet deployed).
