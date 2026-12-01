# Portfolio Website

My personal portfolio site, live at https://harishpadmanabhan.netlify.app/. It is a single page built with Next.js and hosted on Netlify.

## What's on the page

The sections run in this order.

- **Hero.** My name with rotating titles from a typewriter effect, over an animated particle background.
- **About.** A short introduction and photo.
- **Skills.** Skill cards with a tilt effect.
- **Education.** My degrees and schools.
- **Experience.** A timeline that animates as you scroll.
- **Projects.** Searchable project cards with screenshots, tech stack, highlights, and a link to each repo.
- **Resume.** My resume PDF embedded in the page, with a download link.
- **Contact.** A form that sends messages through Web3Forms, so the site needs no backend.

## Tech

- Next.js 16 with the App Router, React 19, and TypeScript
- Tailwind CSS 4
- Framer Motion for animations
- typewriter-effect, react-parallax-tilt, and tsParticles for the hero and skills effects
- react-icons
- Web3Forms for the contact form

## How to run

```bash
npm install
```

The contact form needs a Web3Forms access key. Create `.env.local` in the repo root.

```
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
```

Start the dev server.

```bash
npm run dev
```

Other scripts.

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # ESLint
```

## Updating content

- Projects are in `components/Home/Projects/data.ts`.
- Jobs are in `components/Home/Experience/data.ts`.
- Nav links are in `constant/constant.ts`.
- Images are in `public/images/` and the resume is `public/Harish_Padmanabhan_Resume.pdf`.

## Deployment

The live site is hosted on Netlify. Add `NEXT_PUBLIC_WEB3FORMS_KEY` to the Netlify environment variables so the contact form works in production.

## Project structure

```
app/
  layout.tsx            Root layout and page metadata
  page.tsx              Renders the home page
  globals.css
components/Home/
  Home.tsx              Puts the sections in order
  Hero/                 Hero and particle background
  About/
  Skills/
  Education/
  Experience/           Timeline and job data
  Projects/             Project cards and project data
  Resume/               Embedded resume
  Contact/              Web3Forms contact form
  Navbar/               Desktop and mobile nav
constant/constant.ts    Nav links
public/                 Images and resume PDF
```
