# Smartfarm Consultants — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19 | UI framework |
| react-dom | ^19 | DOM renderer |
| react-router-dom | ^7 | Client-side routing (5 pages) |
| vite | ^6 | Build tool |
| @vitejs/plugin-react | ^4 | Vite React plugin |
| typescript | ^5 | Type safety |
| tailwindcss | ^4 | Utility-first CSS |
| @tailwindcss/vite | ^4 | Tailwind Vite integration |
| gsap | ^3.12 | Core animation engine + ScrollTrigger + SplitText |
| lenis | ^1 | Smooth scroll with inertia |
| lucide-react | ^0.469 | Icons (hamburger, close, chevron, check-circle, quote) |

**Fonts (Google Fonts via `<link>`):** DM Sans (400, 500, 600, 700), Inter (400)

---

## Component Inventory

### Layout (shared across all pages)

| Component | Source | Notes |
|-----------|--------|-------|
| Navbar | Custom | Scroll-aware transparency → solid background transition. Desktop: inline links + CTA. Mobile: hamburger → fullscreen overlay with staggered GSAP entrance. |
| Footer | Custom | 4-column grid (brand / services / company / connect) + bottom bar. |

### Sections (page-specific, used once)

| Section | Page | Notes |
|---------|------|-------|
| HeroSection | Homepage | Full-viewport video background with overlay text and brand color-block |
| AboutSnapshot | Homepage | 2-column: mission text + animated statistics |
| ServicesOverview | Homepage | 2×2 image-card grid with hover-reveal descriptions |
| ProductSpotlight | Homepage | 2-column: drone image + feature list |
| Testimonials | Homepage | Dark-background card slider with dot navigation |
| CallToAction | Homepage | Centered CTA on dark green background |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| ColorBlockHeading | Custom | AboutSnapshot, ServicesOverview, ProductSpotlight, Testimonials, CallToAction — wraps heading text in lime-background block with GSAP scaleX reveal animation. Accepts: `text`, `size`, `className`. |
| ServiceCard | Custom | ServicesOverview — image background card with hover-reveal description overlay. Accepts: `image`, `title`, `description`. |
| TestimonialCard | Custom | Testimonials — quote card with avatar. Accepts: `quote`, `name`, `location`, `avatar`. |
| AnimatedStat | Custom | AboutSnapshot — number that counts up from 0 on scroll. Accepts: `value`, `suffix`, `label`. |
| ScrollReveal | Custom | All sections below hero — scroll-triggered entrance (translateY + opacity). Wraps children with configurable `delay`, `stagger`, `direction`. |

### shadcn/ui Components

This project uses a highly custom design language (signature color blocks, specific animation patterns, custom card hover behaviors). No standard shadcn/ui components are used — all UI is custom-built to match the design specification precisely.

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Color-Block Heading Reveal | GSAP | `scaleX: 0 → 1` on block container with `transform-origin: left`, text fades in with slight delay. ScrollTrigger at "top 80%". Reusable in ColorBlockHeading component. | Low |
| Hero Brand Reveal | GSAP | `clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)` on lime block, 1.2s power3.out. Text opacity fade delayed 0.3s. Runs on page load (not scroll). | Medium |
| Hero Content Sequence | GSAP | Timeline: tagline → sub-tagline → CTA staggered `translateY(30px) → 0`, opacity. Delayed 1.0s after page load. | Low |
| Scroll Indicator Bounce | CSS @keyframes | Infinite `translateY(0 → 8px → 0)`, 2s ease-in-out. Pure CSS, no library needed. | Low |
| Scroll-Triggered Section Reveals | GSAP + ScrollTrigger | Default: `translateY(60px) → 0`, opacity 0 → 1, 0.8s power2.out. Configurable stagger between sibling elements. Triggered at "top 85%". Encapsulated in ScrollReveal wrapper component. | Low |
| Stat Count-Up | GSAP | `gsap.to` with `snap: { snapTo: 1 }` on a proxy object, render to DOM via onUpdate. 1.5s power2.out, stagger 0.2s. ScrollTrigger at "top 80%". | Medium |
| Service Card Hover | CSS transitions | Overlay opacity 0.4 → 0.7, description `translateY(20px) → 0` with opacity. All CSS transition 0.4s. | Low |
| Card Hover (Product/Testimonial) | CSS transitions | `translateY(-6px)`, shadow intensifies. CSS transition 0.4s/0.3s. | Low |
| Nav Scroll Transition | Custom hook + CSS | `useScrollPosition` hook toggles class when scrollY > 50. CSS transitions background/shadow 0.3s. | Low |
| Mobile Menu Overlay | GSAP | Fullscreen Jungle Green overlay. Links stagger `translateY(60px) → 0`, 0.08s stagger, 0.6s ease. Triggered on hamburger click. | Medium |
| Scroll Indicator Fade-In | GSAP | Opacity 0 → 1 at delay 2.0s in hero timeline. | Low |
| Testimonial Dot Navigation | React state | Active index state controls visible card set. CSS transition on cards. | Low |
| Button Hover | CSS transitions | Background-color, border-color, scale(1.02). Pure CSS. | Low |
| Smooth Scroll | Lenis | Global instance in App root. `lerp: 0.1`, `smoothWheel: true`. Synced with GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`. | Low |

---

## State & Logic Plan

### Lenis ↔ GSAP ScrollTrigger Synchronization

Lenis must drive ScrollTrigger's scroll position to keep scroll-triggered animations in sync with smooth scrolling. A single Lenis instance is created at the app root and connected via `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(lenis.raf)`. This prevents animation desync issues.

### React-GSAP Integration Pattern

All GSAP animations target refs (never React state). Use `useRef` for DOM targets and `useLayoutEffect` for GSAP setup. ScrollTrigger instances are created inside `useLayoutEffect` and cleaned up on unmount. For hero entrance animations, use a single GSAP timeline with sequential delays rather than multiple independent tweens.

### ColorBlockHeading Reuse Strategy

The signature animation pattern (scaleX block reveal) appears on 5 sections across the homepage. Extract into a self-contained component that accepts text content, size variant, and optional className. The component internally manages its own GSAP ScrollTrigger setup and cleanup. This prevents animation code duplication and ensures consistent behavior.

### Mobile Menu Animation Toggle

The hamburger → fullscreen overlay transition uses a GSAP timeline that plays forward on open and reverses on close. The timeline is created once in `useLayoutEffect` and stored in a ref. This avoids recreating animations on every toggle and allows smooth reverse playback.

---

## Other Key Decisions

### No shadcn/ui Components

The design uses a fully custom visual language — signature lime color-block headings, custom card hover behaviors, bespoke testimonial slider, and specific animation choreography. Standard shadcn components would require heavy override to match, making custom components the more efficient choice.

### Vite + Tailwind v4 (no Next.js)

Multi-page routing is handled by react-router-dom. No SSR, API routes, or server features are needed — Vite provides a faster, simpler build setup than Next.js for this static marketing site.

### Video Asset Handling

The hero background video is a 5-second ambient loop. Use a `<video>` element with `autoPlay muted loop playsInline` attributes. The video should be optimized (compressed MP4, ≤5MB) and placed in the `public/` directory. Include a poster image (first frame) for faster perceived load.
