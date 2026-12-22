# Haider Ali — Portfolio

Personal portfolio website of Haider Ali, a frontend developer from
Faisalabad, Pakistan, and BS Computer Science student at Virtual
University. The site presents selected live projects, skills, and a
contact form, with a dark design, gold accents, and a light mode.

## Features

- Dark and light theme toggle, remembered after a refresh
- Animated hero with portrait, rotating badge, and skills marquee
- Focus cards with a typing animation when scrolled into view
- Selected work with live project links and screenshots
- About section with a gentle 3D portrait tilt and parallax
- Skills overview rows
- Contact form that opens Gmail compose addressed to Haider
- Email, WhatsApp, GitHub, and LinkedIn links
- Floating WhatsApp button
- Fully responsive layout
- Reduced-motion support for visitors who prefer less animation

## Tech

- React
- Vite
- Plain CSS, organized per component
- Google Fonts: Sora, Manrope, and Newsreader

## Project Structure

```text
src/
  assets/       Images used across the site
  components/   Page sections and shared UI pieces, each with its CSS
  data/         Projects, skills, and site links
  hooks/        Theme, scroll reveal, reduced motion, and 3D tilt
  App.jsx       Page composition
  main.jsx      Application entry point
  index.css     Theme variables and base styles
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```
