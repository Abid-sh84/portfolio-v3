<div align="center">

# Abid Shaikh

**Full Stack Developer · Thane, India**

The source code of my portfolio, developer blog and an assistant that answers questions about my work.

<a href="https://abidshaikh.dev"><img src="https://img.shields.io/badge/Live_Site-abidshaikh.dev-F97316?style=for-the-badge&logo=vercel&logoColor=white" alt="Live site"></a>

<img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
<img src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19">
<img src="https://img.shields.io/badge/Tailwind_CSS-4-0891B2?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
<img src="https://img.shields.io/badge/Node.js-20.9+-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 20.9 or later">

<br><br>

<a href="https://abidshaikh.dev"><img src="docs/preview.jpg" alt="Home page of abidshaikh.dev" width="100%"></a>

</div>

---

## ✨ Highlights

| | Feature | What it does |
|:-:|---------|--------------|
| 🎬 | **Scroll-driven home page** | Showreel, a 3D spiral of engineering focus areas and stacked project cards |
| 💼 | **Case studies** | A page for each project, plus service and industry pages |
| 📝 | **MDX blog** | Syntax highlighting, table of contents, related posts and FAQ markup |
| 🤖 | **Ask anything bar** | Powered by Google Gemini and limited to questions about me |
| 🔍 | **SEO built in** | Metadata, canonical URLs, sitemap, robots rules, JSON-LD and `llms.txt` |
| ⚡ | **Performance and accessibility** | Off-screen animations pause, three.js loads late, reduced motion is respected |

## 🛠️ Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=nextjs,react,tailwind,nodejs,threejs,md,redis,vercel" alt="Next.js, React, Tailwind CSS, Node.js, three.js, Markdown, Redis and Vercel">

</div>

| Area | Tools |
|------|-------|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4, custom CSS |
| Motion and 3D | Framer Motion, GSAP, React Three Fiber, three.js |
| Content | MDX (`next-mdx-remote`), `gray-matter` |
| Assistant | Google Gemini API, Upstash Redis |
| Hosting | Vercel |

## 🚀 Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/Abid-sh84/portfolio-v3.git
cd portfolio-v3
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 🔑 Environment variables

The site runs without any of these. Add them to `.env.local` to enable the related feature.

| Variable | Purpose |
|----------|---------|
| `GEMINI_API_KEY` | Turns on the Ask anything assistant |
| `GEMINI_MODEL` | Overrides the default Gemini model |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Saves chats that visitors have agreed to share (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work) |
| `NEXT_PUBLIC_SITE_URL` | Overrides the site URL, which defaults to `https://abidshaikh.dev` |

Never commit `.env.local`, and never prefix a secret with `NEXT_PUBLIC_`.

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 📁 Project structure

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

## ✏️ Editing content

| To change | Edit |
|-----------|------|
| Profile, projects, experience, education | `lib/profile.js` |
| Home page text and media | `lib/site.js` |
| Case studies, services, industries | `lib/pages.js` |
| Blog posts | `content/blogs/*.mdx` |

A new `.mdx` file in `content/blogs/` is added to the blog and the sitemap on the next build. See [docs/architecture.md](docs/architecture.md) for how everything fits together.

## 📬 Contact

<div align="center">

<a href="https://abidshaikh.dev"><img src="https://img.shields.io/badge/Website-abidshaikh.dev-111827?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website"></a>
<a href="https://github.com/Abid-sh84"><img src="https://img.shields.io/badge/GitHub-Abid--sh84-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
<a href="https://www.linkedin.com/in/shkabid40/"><img src="https://img.shields.io/badge/LinkedIn-shkabid40-0A66C2?style=for-the-badge" alt="LinkedIn"></a>
<a href="https://x.com/shkabid40"><img src="https://img.shields.io/badge/X-@shkabid40-000000?style=for-the-badge&logo=x&logoColor=white" alt="X"></a>

<br><br>

© Abid Shaikh. All rights reserved.

</div>
