# Addis Go

Navigate Addis Ababa without asking anyone. A premium landing page for the Addis Go public transport companion app.

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Tailwind CSS 4**
- **Framer Motion** — scroll and UI animations
- **GSAP + ScrollTrigger** — cinematic scroll sequences
- **Lenis** — smooth scrolling
- **Three.js / React Three Fiber** — available for 3D enhancements

## Getting Started

```bash
npm install
cp .env.example .env.local   # then add your Mapbox token
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create `.env.local` from `.env.example`:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Recommended | [Mapbox access token](https://account.mapbox.com/access-tokens/) for live Addis Ababa map |
| `NEXT_PUBLIC_SPLINE_SCENE_URL` | Optional | Spline 3D phone scene URL — falls back to React Three Fiber |

Without a Mapbox token, the route map section uses an animated SVG fallback with a setup hint.

## Sections

1. Hero — animated map background, phone mockup, CTAs
2. Interactive Journey — scroll-driven timeline
3. Phone Mockup — 3D tilt on mouse movement
4. Why Addis Go — glass feature cards
5. Map Section — interactive route hover
6. Who Uses Addis Go — animated user cards
7. Community — report types and verification
8. Admin Dashboard — live statistics preview
9. Future Vision — Africa expansion timeline
10. Testimonials — user quotes
11. Pricing — Free and Pro plans
12. Download — App Store and Google Play CTAs
13. Footer — links and socials

## Color Palette

| Token | Value |
|-------|-------|
| Taxi Yellow | `#FFD23F` |
| Midnight Navy | `#0B1220` |
| GPS Blue | `#00D4FF` |
| Success Green | `#00C853` |
| Near Black | `#05070A` |

## Fonts

- Headings: Space Grotesk
- Body: Inter
- Numbers: Manrope
