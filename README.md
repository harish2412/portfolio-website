# Portfolio Website

My personal portfolio site, live at https://harishpadmanabhan.netlify.app. It is one page built with Next.js and Tailwind CSS and hosted on Netlify.

## What's on the page

- A short intro with my current focus and links.
- Project cards. Each one has a short outlook, one key result, the tech, and a link to the repo.
- What I am working on now, my skills, education, and awards.
- A contact form that sends messages through Web3Forms, so the site needs no backend.

The site has light and dark themes. It follows the system setting until a visitor picks one. Scroll reveals and hover motion turn off for anyone who has reduced motion set.

## How to run

```bash
npm install
npm run dev
```

The contact form needs a Web3Forms access key. Put it in `.env.local` in the repo root.

```
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
```

Other scripts.

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # ESLint
```

## Updating content

- Projects are in `data/projects.ts`. Each card's thumbnail is `public/projects/<slug>.png`.
- To mark a project as unfinished, give it a `status` such as `"In progress"`. Delete that line when it is done.
- Everything else on the page is in `data/site.ts`.

## Adding a resume

Drop the PDF in as `public/resume.pdf` and rebuild. Resume links then show up in the header and the intro. Delete the file and rebuild to hide them again.

## Images

The project thumbnails and the social preview image `public/og.png` come from `make_cards.py` in my github-social-cards folder. After running it, copy `0-portfolio-og.png` to `public/og.png` and each `<n>-<slug>.png` to `public/projects/<slug>.png`.

## Deployment

Netlify builds the `main` branch with `npm run build`. The Web3Forms key is set as `NEXT_PUBLIC_WEB3FORMS_KEY` in the Netlify environment variables.

## Project structure

```
app/
  layout.tsx        Metadata, fonts, theme script, header
  page.tsx          All page sections
  globals.css       Theme colors and motion
  sitemap.ts        sitemap.xml
  robots.ts         robots.txt
  icon.svg          Favicon
components/         Header, theme toggle, project card, contact form, icons
data/               Page content
lib/resume.ts       Turns resume links on when public/resume.pdf exists
public/             Photo, project thumbnails, social preview image
```
