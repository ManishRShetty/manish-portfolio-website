# Design Language & UI System

This document defines the visual design language, tokens, typography, motion physics, and component patterns used across **manishshetty.dev** (`manish-portfolio-website`).

---

## 1. Core Aesthetic & Philosophy

- **Apple-Inspired Dark Minimalism:** Pure black canvas (`#000000`), high-contrast white typography, generous negative space (`py-32`), and restrained accents.
- **Tactile Spring Physics:** Interactions and scroll reveals use physical spring curves (`framer-motion`) rather than linear eases, paired with a signature **"Apple Blur" reveal** (`blur(10px)` + vertical offset resolving to crisp focus).
- **Translucent Glassmorphism:** Sticky navigation, floating badges, and modal backdrops use semi-transparent dark surfaces (`bg-black/80`, `bg-white/5`) with `backdrop-blur-md` and hairline borders (`border-white/5`, `border-white/10`).
- **Subtle Atmospheric Depth:** Soft, oversized radial blue blurs (`pointer-events-none`) create subtle "Aurora" ambience behind focal areas like the Hero and Contact card without cluttering the layout.

---

## 2. Color System

### Surfaces & Backgrounds

| Token / Usage | Value | Tailwind Class |
| :--- | :--- | :--- |
| **Primary Canvas** | `#000000` | `bg-black` |
| **Project Card Surface** | `#080808` | `bg-[#080808]` |
| **Case Study Surface (Outbox)** | `#09090B` | `bg-[#09090B]` |
| **Elevated Card / Modal / Form** | `#1C1C1E` | `bg-[#1C1C1E]` |
| **Glass Pill / Input Idle** | `rgba(255, 255, 255, 0.05)` | `bg-white/5` |
| **Glass Pill / Input Focus** | `rgba(255, 255, 255, 0.10)` | `bg-white/10` |
| **Sticky Header Surface** | `rgba(0, 0, 0, 0.80)` | `bg-black/80 backdrop-blur-md` |
| **Modal Backdrop** | `rgba(0, 0, 0, 0.60)` | `bg-black/60 backdrop-blur-md` |

### Foreground & Text Hierarchy

| Role | Value | Tailwind Class |
| :--- | :--- | :--- |
| **Primary Headings & Emphasis** | `#FFFFFF` | `text-white` / `text-white/90` |
| **Subheading Gradient** | `#FFFFFF` → `rgba(255,255,255,0.6)` | `bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent` |
| **Body Copy (Primary)** | `#D4D4D4` | `text-neutral-300` |
| **Body Copy (Secondary)** | `#A3A3A3` / `#8E8E93` | `text-neutral-400` / `text-[#8E8E93]` |
| **Muted / Meta / Eyebrow** | `#737373` / `#525252` | `text-neutral-500` / `text-neutral-600` |

### Borders & Dividers

- **Card Hairline (Idle):** `border-white/5`
- **Card / Pill Hairline (Hover / Active):** `border-white/10` → `border-white/30`
- **Section & Header Dividers:** `border-neutral-800`, `border-neutral-900`
- **Gradient Hairline Divider (Footer):** `h-px bg-gradient-to-r from-transparent via-white/10 to-transparent`
- **Modal Edge Ring:** `ring-1 ring-white/10`

### Accents & Semantic Tokens

| Purpose | Value / Classes |
| :--- | :--- |
| **Primary Brand Accent (Blue)** | `#3B82F6` (`blue-500`), `#60A5FA` (`blue-400`), `#0A84FF` (Achievements icon) |
| **Aurora Ambient Glow** | `bg-blue-600/20` (Hero), `bg-blue-600/15` (Outbox Hero), `bg-blue-600/10` (Contact card) |
| **Timeline Beacon Glow** | `bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)] ring-4 ring-black` |
| **Text Selection** | `selection:bg-purple-500 selection:text-white` |
| **Live / Verified Status** | `bg-emerald-400` / `text-emerald-400` |
| **Success State** | `bg-green-500` / `bg-green-500/10 border-green-500/20 text-green-500` |
| **Error State** | `border-red-500` / `bg-red-500/10 border-red-500/20 text-red-500` |
| **Highlight / Commendation Pill** | `text-amber-400 bg-amber-500/10 border-amber-500/20` |

> **CSS Variable Layer (`app/globals.css` & `tailwind.config.ts`):** Uses HSL-based shadcn/ui tokens (`--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1`..`5`, `--radius: 0.5rem`) with `darkMode: ["class"]`.

---

## 3. Typography

### Font Families

- **Primary Sans-Serif (`font-sans`):** `Satoshi`, `Inter`, `sans-serif` (Satoshi loaded via Fontshare in `app/layout.tsx`, rendered with `antialiased`).
- **Monospace (`font-mono`):** System monospace stack used for section eyebrow tags, dates/durations, form labels, and technical metadata.

### Type Scale & Hierarchy

| Element | Classes |
| :--- | :--- |
| **Hero Display (`h1`)** | `text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white` |
| **Outbox Hero Display (`h1`)** | `text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.08]` |
| **Section Heading (`h2`)** | `text-4xl md:text-6xl font-bold tracking-tighter` or `text-5xl md:text-7xl font-bold tracking-tight` |
| **Hero Subheading** | `text-2xl md:text-3xl font-medium` (gradient text) |
| **Card / Role Heading (`h3`)** | `text-xl font-semibold tracking-tight` (cards) / `text-2xl font-bold tracking-tight` (timeline) |
| **Lead Paragraph** | `text-lg md:text-xl text-neutral-400 font-light leading-relaxed` |
| **Body / Task List** | `text-sm` to `text-base text-neutral-400 leading-relaxed` |
| **Form & Eyebrow Labels** | `text-xs font-mono text-neutral-500 uppercase tracking-wider` |
| **Tech Stack Pills** | `text-[11px] font-medium text-neutral-300 tracking-wide` |

---

## 4. Layout, Spacing & Geometry

### Container Widths

| Width | Usage |
| :--- | :--- |
| `max-w-7xl` | Sticky Header, Footer |
| `max-w-5xl` | About section, Outbox Labs sections |
| `max-w-4xl` | Hero, Experience, Community, Education, Case Study Modal |
| `max-w-3xl` | Achievements, Contact Form |

### Vertical Rhythm & Padding

- **Section Vertical Padding:** `py-32` (or `py-24 sm:py-32` / `py-20 md:py-32`)
- **Horizontal Gutters:** `px-4 sm:px-6 lg:px-8` (containers) / `px-6` (sections)
- **Card Padding:** `p-6` (Project Card, Achievements) → `p-8 md:p-12` (Contact Form, Outbox Case Studies)

### Border Radius Scale

| Radius | Usage |
| :--- | :--- |
| `rounded-full` | Buttons, status pills, tech/nav badges, social icon buttons, timeline dots |
| `rounded-xl` | Form inputs, submit buttons, floating card logo badges |
| `rounded-2xl` | Achievement cards, company logo containers |
| `rounded-3xl` | Project cards, Contact form container, Case Study Modal, Outbox cards |
| `rounded-[2rem]` | Featured Product Card (full-width) |

---

## 5. Motion & Interaction Physics

Built with **Framer Motion** (`framer-motion`) and `tailwindcss-animate`.

### Spring & Easing Presets

| Preset | Configuration | Usage |
| :--- | :--- | :--- |
| **Content Reveal Spring** | `{ type: "spring", stiffness: 100, damping: 20 }` | Section & item entrance (`Hero`, `About`, `Projects`, `Experience`, `Contact`) |
| **Header Entrance Spring** | `{ type: "spring", stiffness: 260, damping: 20 }` | Sticky header slide-down (falls back to `tween` `0.3s` with `useReducedMotion`) |
| **Modal Spring** | `{ type: "spring", stiffness: 350, damping: 25, mass: 1 }` | `CaseStudyModal` scale & blur pop-in |
| **Focus / Button Spring** | `{ type: "spring", stiffness: 300, damping: 25 }` | Submit buttons and interactive focus states |
| **Tactile Hover Spring** | `{ type: "spring", stiffness: 400, damping: 17..25 }` | Social buttons (`scale: 1.15, y: -2`), skill pills, nav items |
| **Apple Ease Curve** | `ease: [0.16, 1, 0.3, 1]` (`duration: 0.8`) | Footer social row reveal |
| **Timeline Draw** | `{ duration: 1, ease: "circOut" }` | Vertical timeline `scaleY: 0 -> 1` |

### Signature Animation Patterns

- **Apple Blur Reveal (`itemBlurVariant`):**
  - `hidden`: `{ opacity: 0, y: 20..40, filter: 'blur(8px..10px)' }` (or `x: -20` for timeline items)
  - `visible`: `{ opacity: 1, y: 0, filter: 'blur(0px)' }`
- **Scroll Triggering:** `initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}` with `staggerChildren: 0.1` to `0.2`.
- **Micro-interactions:**
  - Buttons: `whileHover={{ scale: 1.02..1.05 }}` and `whileTap={{ scale: 0.95..0.98 }}`.
  - Card Media: `transition-transform duration-700 ease-out group-hover:scale-105`.
  - Card Title / Role: `group-hover:text-blue-400 transition-colors duration-300`.
  - Nav Link Underline: `scaleX: 0 -> 1` (`origin-left`, `duration: 0.2`).

---

## 6. Component Patterns

### Sticky Glass Header (`components/Header.tsx`)
- Fixed height `h-16`, `sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-neutral-800`.
- Left-aligned brand SVG logo (`/logo.svg`), right-aligned desktop nav links (`text-sm font-medium text-neutral-400 hover:text-white`) + glass pill CTA (`bg-white/10 border-white/10 rounded-full`).
- Route isolation: suppresses root `Header` and `Footer` on `/outboxlabs` via `usePathname()`.

### Timeline Sections (`Experience.tsx`, `Community.tsx`, `Education.tsx`)
- Left vertical gradient track (`w-[2px] bg-gradient-to-b from-white/20 via-white/5 to-transparent`).
- Glowing blue node indicator (`w-3 h-3 bg-blue-500 rounded-full ring-4 ring-black`).
- Clean task bullets using `w-1.5 h-1.5 rounded-full bg-white/20` instead of default HTML bullets.

### Project Cards & Case Study Modal (`Projects.tsx`, `CaseStudyModal.tsx`)
- Cards sit on `bg-[#080808] border border-white/5 rounded-3xl` with `aspect-video` thumbnails, lazy loading, pulse skeleton placeholder (`bg-neutral-800 animate-pulse`), and bottom-fade gradient (`from-[#1C1C1E]`).
- Floating logo badge in top-left (`bg-black/60 border border-white/10 backdrop-blur-md rounded-xl`).
- Modal uses `bg-[#1C1C1E] rounded-3xl shadow-2xl ring-1 ring-white/10` with hidden scrollbars and `Escape` key dismissal.

### Buttons & Inputs (`Hero.tsx`, `Contact.tsx`, `Footer.tsx`)
- **Primary CTA:** `bg-white text-black font-semibold rounded-full` (or `rounded-xl` for form submit) with `hover:bg-neutral-200`.
- **Secondary / Ghost Pill:** `bg-white/5 border border-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/10 hover:border-white/30`.
- **Form Inputs:** Leading icon (`left-4 top-3.5 text-neutral-500 group-focus-within:text-white`), `pl-12 pr-4 py-3 bg-white/5 border border-white/5 rounded-xl focus:bg-white/10 focus:border-white/20`.

---

## 7. Iconography

- **UI & Navigation Icons:** `lucide-react` (consistent `14px`–`20px` sizing).
- **Technology & Brand Icons:** `react-icons` (`fa`, `si`, `ri`, `md`) and minimal inline SVGs (`Icons.tsx`, `Footer.tsx`, `Achievements.tsx`).
