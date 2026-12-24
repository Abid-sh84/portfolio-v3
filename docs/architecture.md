# Architecture

How this portfolio is put together, and where to change things.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion, MDX (`next-mdx-remote`), `lucide-react` and `react-icons`.

There is no backend or database. Pages are built from files in this repo, and the contact form opens a pre-filled email in the visitor's mail app.

## Folders

```
app/                 Routes. One folder per URL. Keep these thin.
components/
  layout/            Chrome shared by every page
    Shell.jsx          wraps a page: fonts, styles, Frame and Finale
    Frame.jsx          fixed logo, call button, dock, menu, progress line, clock, call pill
    Finale.jsx         closing call to action and footer
  home/              Sections of the home page (some are reused on other pages)
  pages/             Parts used only by inner pages
  shared/            Small pieces used in several places
  blog/              Article page: MDX styling, table of contents, previous/next
hooks/               useMobile.js (true at 900px wide and below)
lib/                 Content and helpers (no UI)
content/blogs/       Blog posts, one .mdx file each
styles/              studio.css and pages.css
public/              Images and video served as they are
docs/                This file
references/          Design recordings, kept local (.mov files are git-ignored)
```

## Home page

`app/page.js` renders these in order inside `Shell`:

| # | On screen | Component (`components/home/`) | Content in `lib/site.js` | CSS class |
|---|-----------|--------------------------------|--------------------------|-----------|
| 1 | Headline, photo, logo strip | `Hero.jsx` | `hero` | `.hero` |
| 2 | About-me video | `Showreel.jsx` | `reel` | `.reel` |
| 3 | My toolkit | `Toolkit.jsx` | `toolkit` | `.toolkit` |
| 4 | Engineering Focus (3D spiral) | `Exploring.jsx` + `ExploringScene.jsx`, styles in `styles/exploring.css` | `exploring` | `.explore` |
| 5 | What I ship (stacked cards) | `ProjectStack.jsx` | `projectCards` | `.services` |
| 6 | From my blog | `BlogSection.jsx` + `BlogFan.jsx` | posts in `content/blogs/` | `.words` |
| 7 | Developer & content creator | `CreatorRing.jsx` | `reelCovers` | `.team` |

The CSS class names are older than the component names, so use this table to match them.

`WorkRing.jsx` (the "See more work" ring, content `ring`) is not used on any page now; it is kept in case you want it back.

## Routes

| URL | File in `app/` | Notes |
|-----|----------------|-------|
| `/` | `page.js` | home |
| `/works` | `works/page.js` | all projects |
| `/work/[slug]` | `work/[slug]/page.js` | one project; slug is the project `id` |
| `/about` | `about/page.js` | Intro, stats, experience timeline, education, toolkit, beliefs, blog. Animated parts in `components/pages/AboutParts.jsx`; data from `lib/profile.js` |
| `/pricing` | `pricing/page.js` | |
| `/contact` | `contact/page.js` | |
| `/start-a-project` | `start-a-project/page.js` | |
| `/join-us` | `join-us/page.js` | |
| `/services/[slug]` | `services/[slug]/page.js` | layout in `components/pages/Landing.jsx` |
| `/industries/[slug]` | `industries/[slug]/page.js` | same layout |
| `/blog`, `/blog/[slug]` | `blog/` | `blog/layout.js` adds the `Shell` |
| `/site-map` | `site-map/page.js` | |

`sitemap.js`, `robots.js` and `opengraph-image.js` produce the SEO files.

## Where content lives

| To change | Edit |
|-----------|------|
| Name, email, social links, projects, experience, education, skills | `lib/profile.js` |
| Home page text, images and video; contact details; footer links | `lib/site.js` |
| Inner page copy: case studies, services, industries | `lib/pages.js` |
| Blog SEO metadata and structured data | `lib/seo.js` |
| Blog posts | `content/blogs/*.mdx` |

`lib/blog.js` reads the MDX files from disk, so only server components can import it. That is why `BlogSection` (server) loads the posts and passes them to `BlogFan` (client).

## Common changes

**Add a blog post.** Add `content/blogs/my-post.mdx` with front matter like the existing posts (`title`, `description`, `date`, `author`, `category`, `tags`, `coverImage`, `featured`). Put the cover image in `public/`.

**Add a project.**
1. Add it to `projects` in `lib/profile.js`, with a screenshot in `public/projects/`. This creates its `/work/<id>` page.
2. In `lib/site.js`, replace a `soon` card in `projectCards`, and optionally a placeholder in `work` and `ring`.

**Add a skill.** Add the name to a group in `toolkit` (`lib/site.js`), then map that name to an icon and colour in `logos` at the top of `Toolkit.jsx`. A name without a mapping breaks the page.

**Add a reel cover.** Put a 9:16 image in `public/reels/` and add it to `covers` in `lib/site.js`. Keep the card count (`length: 9`) a multiple of the number of covers, and adjust `lift` in `CreatorRing.jsx` if the count changes.

**Change the video.** Replace `reel.video` and `reel.poster`. The layout expects 16:9 with no sound. Set `video: null` to show the image slideshow instead.

## Styling

- `styles/studio.css`: the look of the site, including home sections.
- `styles/pages.css`: inner pages, plus many phone rules (home page ones too).
- `app/globals.css`: Tailwind and base styles, used by the blog article components.
- Rules are scoped under `.studio`. Later rules override earlier ones, so check the end of each file before adding a new rule.
- The breakpoint is **900px**, both in CSS and in `useMobile`.

## Motion

Scroll effects use `useScroll` with `useSpring`/`useTransform` on a tall section whose child is `position: sticky`. The section height controls how long the effect lasts.

- An element with `data-tone="dark"` tells `Frame` to switch its text to white while that element is behind it.
- `Frame` also uses the ids `toolkit` and `from-blog`, and the class `.more`, to decide when to show the call pill. Keep them if you rename things.

## Commands

```bash
npm run dev     # local server on http://localhost:3000
npm run lint
npm run build
npm start       # serve the production build
```

## Still to do

- Placeholders: `Project 03`–`07` in `work`, the `quote` on the contact page, and the two "Coming soon" cards.
- These packages in `package.json` no longer appear to be imported and can be removed after a test build: `@radix-ui/*`, `class-variance-authority`, `@next/mdx`, `@mdx-js/*`.
- `next.config.mjs` allows remote images from any host; narrow it if you don't need that.

## Ask bar

`components/layout/AskBar.jsx` (styles in `styles/ask.css`) is the "Ask anything" input at the bottom of every page. `Frame.jsx` hides it while the "See more work" ring fills the screen.

- It posts to `app/api/ask/route.js`, which calls Google's Gemini API. The key is `GEMINI_API_KEY`, in `.env.local` locally (git-ignored) and in the host's environment variables. Never put it in client code or prefix it with `NEXT_PUBLIC_`.
- What the bot knows, and its "only about Abid" rules, are in `lib/askContext.js`. It reads `lib/profile.js`, `lib/site.js` and the blog titles.
- The model defaults to `gemini-3.5-flash-lite`; `GEMINI_MODEL` overrides it.
- Chats are recorded only after the visitor presses Accept. `lib/chatLog.js` saves them to Upstash Redis as `chat:<date>-<random>` lists and keeps them 90 days. It needs `KV_REST_API_URL` and `KV_REST_API_TOKEN` (the Vercel Upstash integration adds both); without them nothing is saved and chat still works. No IP address is stored.
- Limits: 300 characters a question, 5 questions a minute per visitor, plus Google's free quota.

## Performance

Rules that keep scrolling smooth:

- **Nothing runs off screen.** `Frame.jsx` adds `.paused` to `.hero`, `.toolkit`, `.explore` and `.ab-photo` when they leave the screen, which stops their looping CSS animations. Add a new section there if it has one. Frame loops (`useAnimationFrame`, WebGL) must also stop when out of view, as in `CreatorRing.jsx` and `ExploringScene.jsx`.
- **No GSAP ScrollTrigger.** It keeps a frame loop running on every section. `Exploring.jsx` uses a scroll listener with `gsap.quickTo` instead.
- **three.js loads after the page settles** and draws one frame early, so there is no freeze on arrival. Import only the classes you use and list them in `extend()`.
- **Don't put a `color` transition on `.studio`.** It restyles every element on the page each frame.
- **Images:** keep sources under about 500 KB. **Video:** phones get `reel.mobileVideo` (720p); replace both files together.
