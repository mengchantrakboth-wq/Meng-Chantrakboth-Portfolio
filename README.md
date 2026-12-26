# Meng Chantrakboth — Portfolio

A dark/light, glassmorphism developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview the production build
```

## Features

- Dark and light themes with a navbar toggle (saved to `localStorage`, defaults to system preference)
- Animated glass background, scroll reveals, and magnetic buttons
- Sections: Hero, Services, About, Resume, Portfolio, Technical Skills, Programming Languages, Contact
- Responsive layout with reduced-motion support

## Customize

- **Personal info / links:** `src/components/Contact.jsx`, `Footer.jsx`, `Socials.jsx`
- **Projects:** `src/components/Portfolio.jsx`
- **Skills & languages:** `src/components/Skills.jsx`, `Languages.jsx`
- **Resume / CV:** replace `public/cv.pdf`
- **Photo:** replace `public/profile1.webp` and keep the `Avatar` component defaults
- **Theme colors & tokens:** CSS variables at the top of `src/styles/global.css` (`:root` and `[data-theme="light"]`)
- **Social preview image:** replace `public/card_fullstack.png`

## Assets

- `public/cv.pdf` — downloadable CV
- `public/profile1.webp` — profile photo
- `public/card_fullstack.png` — Open Graph / Twitter preview
- `public/favicon.svg` — site icon
