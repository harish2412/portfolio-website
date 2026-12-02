# Portfolio Website

My personal portfolio site, live at https://harishpadmanabhan.netlify.app. It is one page built with Next.js and Tailwind CSS and hosted on Netlify.

## What's on the page

- A short intro with my current focus and links.
- Project cards. Each one has a short outlook, one key result, the tech, and a link to the repo.
- A skills filter. Picking a skill highlights the projects that use it.
- My experience, skills, education, and awards.
- A contact form that sends messages through Web3Forms, so the site needs no backend.

The site has light and dark themes. It starts in dark mode, and a visitor can switch to light with the toggle. Scroll reveals and hover motion turn off for anyone who has reduced motion set.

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

- Projects are in `data/projects.ts`. Each card's thumbnail is `public/thumbnails/<slug>.png`.
- The skills filter matches a skill to a project through the project's tech list. Aliases for tech that goes by another name, like T5 for Hugging Face Transformers, are in `skillAliases` in the same file.
- To mark a project as unfinished, give it a `status` such as `"In progress"`. Delete that line when it is done.
- Everything else on the page is in `data/site.ts`.

## Adding a resume

Drop the PDF in as `public/resume.pdf` and rebuild. Resume links then show up in the header and the intro. Delete the file and rebuild to hide them again.

## Images

The project thumbnails and the social preview image `public/og.png` come from `make_cards.py` in my github-social-cards folder. The site uses the text-free versions in its `site-thumbnails` folder. After running it, copy those to `public/thumbnails/` and `0-portfolio-og.png` to `public/og.png`. If a thumbnail changes, give it a new file name or folder, because the image CDN caches by URL.

## Deployment

Netlify builds the `main` branch with `npm run build`. The Web3Forms key is set as `NEXT_PUBLIC_WEB3FORMS_KEY` in the Netlify environment variables.

## Analytics

The site is ready for Cloudflare Web Analytics but loads nothing until a token is set. To turn it on, add the site in Cloudflare, copy the token from its JS snippet, and set it as `CF_WEB_ANALYTICS_TOKEN` in the Netlify environment variables. The next build adds the beacon. Remove the variable and rebuild to turn it off.

## Project structure

```
app/
  layout.tsx        Metadata, fonts, theme script, header
  page.tsx          All page sections
  not-found.tsx     404 page
  globals.css       Theme colors and motion
  sitemap.ts        sitemap.xml
  robots.ts         robots.txt
  icon.svg          Favicon
components/         Header, theme toggle, hero spotlight, project card, skills filter, contact form, icons
data/               Page content
lib/resume.ts       Turns resume links on when public/resume.pdf exists
public/             Photo, project thumbnails, social preview image
```
