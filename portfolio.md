# OrbitUI v1 – Interactive Dev Portfolio System

## Overview
A balanced, interactive portfolio designed for MNC recruiters. Focus on clarity, performance, and controlled animations.

---

## Tech Stack
- Next.js (App Router)
- Tailwind CSS
- GSAP (animations)
- Three.js (limited usage)
- Node.js / Python backend (AI optional)
- PostgreSQL
- Deployment: Vercel

---

## Design System

### Colors
- Primary: #6366F1
- Accent: #22D3EE
- Background: #0B0F19
- Surface: #111827
- Text Primary: #F9FAFB
- Text Secondary: #9CA3AF
- Border: #1F2937

### Typography
- Font: Inter / Poppins
- H1: 48px
- H2: 32px
- H3: 24px
- Body: 16px

---

## Layout System
- Max Width: 1200px
- Padding: px-6 md:px-12
- Section Spacing: py-20
- Grid: 12 columns (desktop), 1 column (mobile)

---

## Sections

### 1. Hero
- Left: Intro text + CTA
- Right: Three.js canvas
- Animations: GSAP text reveal

### 2. Journey
- 3–4 steps timeline
- Fade + slide animations

### 3. Projects
- Grid layout (3 cols desktop, 1 mobile)
- Cards with hover effects

### 4. Project Details
- Overview
- Problem
- Solution
- Tech Stack
- Challenges
- Outcome

### 5. AI Section
- Chat UI
- RAG-based responses

### 6. Skills
- Categorized grid
- Hover animations

### 7. Dashboard
- GitHub stats
- Experience
- Achievements

### 8. Contact
- Form + CTA

---

## Components

### Button
- Primary: filled
- Secondary: outline

### Card
- Rounded, dark surface
- Hover shadow

### Badge
- Small rounded labels

---

## Animations
- Duration: 0.4s–0.8s
- Easing: power2.out
- Use GSAP selectively

---

## Responsive Rules

### Mobile
- Single column
- Stack sections vertically
- Reduce animation complexity

### Tablet
- 2 column grids
- Medium spacing

### Desktop
- Full grid system
- Enable advanced visuals

---

## Folder Structure

app/
  page.tsx
  projects/[slug]/page.tsx

components/
  Hero.tsx
  Journey.tsx
  Projects.tsx
  ProjectCard.tsx
  AIChat.tsx
  Skills.tsx
  Dashboard.tsx
  Contact.tsx

lib/
  gsap.ts
  ai.ts

styles/
  globals.css

---

## Performance Tips
- Limit Three.js usage
- Lazy load heavy components
- Optimize images
- Keep Lighthouse >85

---

## Development Order
1. Hero
2. Projects
3. Journey
4. Skills
5. AI
6. Dashboard
7. Contact

---

## Final Goal
A clean, interactive, recruiter-friendly portfolio that showcases:
- Strong projects
- Real skills
- Modern UI/UX
- Performance awareness