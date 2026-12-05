# Zain Mehmood — 3D Developer Portfolio

An interactive 3D portfolio built with Next.js 15, React 19, TypeScript, Three.js / React Three Fiber, GSAP, Framer Motion, Lenis and Tailwind CSS v4.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the keys you want
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Before you deploy

1. **Add your CV** to `public/resume/Zain_Mehmood_Full_Stack_Developer_CV.pdf`.
   The page checks the real file and shows its size. If the file is missing, every "Download CV" button scrolls to the CV section, which shows a "being updated" notice instead of a broken link. The home page is static, so **rebuild after adding or replacing the PDF**.
2. **Check your links** in `src/lib/data.ts` → `profile.github` and `profile.linkedin`.
3. **Set `NEXT_PUBLIC_SITE_URL`** to your real domain (used for canonical URLs, Open Graph, the sitemap and robots.txt).
4. **Contact form:** create a [Resend](https://resend.com) API key and set `RESEND_API_KEY`. To send from your own address, verify a domain in Resend and set `CONTACT_FROM_EMAIL`. Without a key, the form shows a clear error and offers a pre-filled `mailto:` link.
5. **AI assistant (optional):** set `ANTHROPIC_API_KEY` to answer with Claude (`claude-opus-5-5`, low effort, cached system prompt). Without a key, or if the API fails, the assistant answers from a built-in keyword knowledge base. Either way, answers are grounded only in `src/lib/data.ts`.

## Editing content

All content lives in **`src/lib/data.ts`**: profile, stats, skills, experience, projects, AI Lab entries and services. The UI, SEO metadata, JSON-LD, CV preview and the AI assistant's knowledge all read from that file, so a single edit updates everything.

- Project `demoUrl` and `repoUrl` are optional. **Live Demo** and **GitHub** buttons appear only when one is set.
- AI Lab entries have a `status` of `"Live on this site"`, `"In Exploration"` or `"Concept"`, and each is labelled in the UI.

## Architecture

```
src/
  app/
    layout.tsx            fonts, SEO metadata, JSON-LD, no-flash theme script
    page.tsx              section composition; checks the CV file on the server
    api/contact/          validation, honeypot + timing trap, rate limit, same-origin check, Resend
    api/assistant/        Claude via @anthropic-ai/sdk (server only), rate limit, fallback answers
    opengraph-image.tsx   generated social card
    sitemap.ts, robots.ts
  components/
    providers/            Lenis ↔ GSAP ScrollTrigger sync, theme, reduced motion, scroll lock
    three/                HeroScene (procedural developer, robot, holo panels), BrainScene, textures
    sections/             Hero, About, Skills, Experience, Projects, AILab, Services, CVPanel, Contact
    layout/               Navbar, Footer, backdrop, cursor glow, scroll progress
    ui/                   Magnetic buttons, TiltCard, Reveal, Counter, Modal, brand icons
    assistant/            floating chat widget
  lib/                    data, knowledge base, validation, rate limiter, hooks
```

## Performance and accessibility

- three.js is code-split (`next/dynamic`, `ssr: false`). The hero shows a server-rendered SVG poster until the first WebGL frame, then crossfades. The AI Lab scene mounts only when it approaches the viewport.
- All 3D is procedural (primitives and canvas textures), so there are no model or texture downloads. DPR is capped and drops automatically when `PerformanceMonitor` sees frame-rate decline. Render loops pause when a scene is off screen.
- On mobile and touch devices: fewer particles, fewer panels and symbols, no contact shadows, lower DPR, no antialiasing, and no tilt or magnetic effects.
- If WebGL is unavailable, the poster stays as a still preview.
- `prefers-reduced-motion` disables Lenis, the GSAP timelines and the Framer Motion transforms, and renders the 3D scenes as a single still frame.
- Semantic landmarks, a skip link, labelled controls, `aria-expanded` and `aria-current`, a focus-trapped modal, keyboard-operable timeline, tabs and widget, and visible focus rings.

## Notes

- The rate limiter is in memory. On serverless hosts each instance keeps its own counts; switch to Redis or Upstash if you need strict global limits.
- The API keys are read only in server routes and never reach the browser bundle.
