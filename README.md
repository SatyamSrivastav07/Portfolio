# Satyam Srivastav — Engineering Portfolio

A production-oriented, animated personal portfolio built to communicate Satyam's full stack engineering depth, project experience, problem-solving practice, and leadership as Captain of FC KIET.

## Features

- Animated preloader, cinematic hero, active glass navigation, and mobile menu
- Lenis smooth scrolling, GSAP ScrollTrigger, and Framer Motion transitions
- Lightweight React Three Fiber wireframe scene on capable desktops
- Cursor spotlight, magnetic buttons, custom cursor, and hover-reactive cards
- Complete experience, projects, engineering, skills, DSA, leadership, education, learning, and contact story
- Four accessible project case studies with focus trapping, Escape close, and internal modal scrolling
- Real project screenshots with CSS browser mockup fallbacks
- Installable PWA with branded icons, standalone display mode, app shortcuts, and offline navigation fallback
- Expandable football achievement wall
- Validated contact form that safely prepares a mail-client message without secrets
- Responsive behavior, reduced motion, keyboard navigation, structured data, robots, and sitemap

## Technology

React 18, Vite, JavaScript, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lenis, React Three Fiber, Three.js, and Lucide React.

## Run locally

~~~bash
npm install
npm run dev
~~~

Validation and preview commands:

~~~bash
npm run lint
npm run build
npm run preview
~~~

## Environment

Copy `.env.example` to `.env` if adding EmailJS or a final production URL. The current form uses a mailto handoff, so no service keys are required and no secrets are hardcoded.

~~~env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_SITE_URL=
~~~

## Project structure

~~~text
src/
├── components/
│   ├── animations/   # Cursor and lightweight 3D scene
│   ├── common/       # Shared UI, preloader, project modal
│   ├── layout/       # Navigation and footer
│   └── sections/     # Page storytelling sections
├── data/             # Personal, project, skill, achievement content
├── hooks/            # Responsive media query hook
├── styles/           # Global visual system and responsive design
├── App.jsx
└── main.jsx
public/
├── icons/             # PWA and Apple touch icons
├── resume/            # Downloadable resume
├── manifest.webmanifest
└── sw.js              # Offline/runtime cache service worker
~~~

## Customization

- Personal links, resume path, statistics, experience, education, and learning: `src/data/portfolioData.js`
- Project content and URLs: `src/data/projects.js`
- Skills: `src/data/skills.js`
- Football results: `src/data/achievements.js`
- Theme and responsive visual rules: `src/styles/index.css`

### Replace the resume

Create `public/resume/`, place the PDF at `public/resume/Satyam-Srivastav-Resume.pdf`, or update `personalInfo.resume`. Every resume control uses the central path and the HTML `download` attribute.

### Add screenshots

Optional image paths:

~~~text
src/assets/images/profile/
src/assets/images/projects/mealmint/
src/assets/images/projects/ai-interview/
src/assets/images/projects/footstream/
src/assets/images/projects/inbox-copilot/
src/assets/images/football/
~~~

The current CSS mockups ensure missing screenshots never produce broken images. New media should use AVIF or WebP where possible, explicit dimensions, descriptive alt text, and lazy loading.

See `ASSETS.md` for exact recommended filenames and dimensions. LinkedIn and LeetCode URLs are replaced in `src/data/portfolioData.js`; empty values intentionally hide unavailable links.

## Progressive Web App

The production build registers `public/sw.js`, links `public/manifest.webmanifest`, and provides standard plus maskable icons. After the deployed site has been visited once, previously loaded same-origin assets and the application shell remain available offline.

To test installation locally:

~~~bash
npm run build
npm run preview
~~~

Open the HTTPS deployment or local preview in a Chromium browser and use its **Install app** action. Service-worker registration is intentionally disabled during `npm run dev` to prevent development assets from becoming stale.

## Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel.
2. Keep the framework preset as Vite.
3. Use `npm run build` and output directory `dist`.
4. Add environment values only if EmailJS is connected.
5. Replace canonical, Open Graph, sitemap, and structured-data `example.com` values with the final domain.

## Performance and accessibility

The 3D scene is lazy-loaded, limited in detail and pixel ratio, and disabled on small screens or with reduced motion. Animation listeners and GSAP contexts are cleaned up. The site provides semantic landmarks, a skip link, visible focus states, labelled controls, accessible errors, touch-safe interactions, and a focus-trapped modal.

## Remaining deployment placeholder

- Replace canonical, Open Graph, sitemap, and structured-data `example.com` values with the final production domain.
