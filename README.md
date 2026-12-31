# Abid Shaikh — Portfolio

The source code of [abidshaikh.dev](https://abidshaikh.dev): my portfolio, developer blog and an assistant that answers questions about my work.

[![Home page of abidshaikh.dev](docs/preview.jpg)](https://abidshaikh.dev)

## Highlights

- **Scroll-driven home page** with a showreel, a 3D spiral of engineering focus areas and stacked project cards.
- **Case studies** for each project, plus service and industry pages.
- **MDX blog** with syntax highlighting, table of contents, related posts and FAQ markup.
- **Ask anything bar**, powered by Google Gemini and limited to questions about me.
- **SEO built in:** per-page metadata, canonical URLs, sitemap, robots rules, JSON-LD and `llms.txt`.
- **Performance and accessibility care:** off-screen animations pause, three.js loads after the page settles, and reduced-motion preferences are respected.

## Tech stack

| Area | Tools |
|------|-------|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4, custom CSS |
| Motion and 3D | Framer Motion, GSAP, React Three Fiber, three.js |
| Content | MDX (`next-mdx-remote`), `gray-matter` |
| Assistant | Google Gemini API, Upstash Redis |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/Abid-sh84/portfolio-v3.git
cd portfolio-v3
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment variables

The site runs without any of these. Add them to `.env.local` to enable the related feature.

| Variable | Purpose |
|----------|---------|
| `GEMINI_API_KEY` | Turns on the Ask anything assistant |
| `GEMINI_MODEL` | Overrides the default Gemini model |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Saves chats that visitors have agreed to share (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work) |
| `NEXT_PUBLIC_SITE_URL` | Overrides the site URL, which defaults to `https://abidshaikh.dev` |

Never commit `.env.local`, and never prefix a secret with `NEXT_PUBLIC_`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
app/          Routes, sitemap, robots and share image
components/   Layout, home, inner page, blog and shared UI
content/      Blog posts (MDX)
lib/          Site content, SEO and blog helpers
hooks/        React hooks
styles/       CSS
public/       Images, video and other static files
docs/         Architecture notes
```

## Editing content

| To change | Edit |
|-----------|------|
| Profile, projects, experience, education | `lib/profile.js` |
| Home page text and media | `lib/site.js` |
| Case studies, services, industries | `lib/pages.js` |
| Blog posts | `content/blogs/*.mdx` |

A new `.mdx` file in `content/blogs/` is added to the blog and the sitemap on the next build. See [docs/architecture.md](docs/architecture.md) for how everything fits together.

## Contact

- Website: [abidshaikh.dev](https://abidshaikh.dev)
- GitHub: [Abid-sh84](https://github.com/Abid-sh84)
- LinkedIn: [shkabid40](https://www.linkedin.com/in/shkabid40/)
- X: [@shkabid40](https://x.com/shkabid40)

---

© Abid Shaikh. All rights reserved.
