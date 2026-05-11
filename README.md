# Arvind Bhandari — Portfolio

A world-class, futuristic, highly animated developer portfolio built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Lenis smooth scroll.

## ✨ Features

- 🎬 **Cinematic Loader** — Animated intro with progress counter
- 🖱️ **Custom Cursor** — Reactive cursor with hover effects
- 🌌 **Interactive Particle Canvas** — GPU-optimized dot system reacting to mouse movement
- 🎞️ **GSAP + ScrollTrigger** — Scroll-linked animations throughout
- 🌊 **Lenis Smooth Scroll** — Buttery-smooth inertia scrolling
- ✨ **Framer Motion** — Page transitions and reveal animations
- 📱 **Fully Responsive** — Premium on mobile, tablet, desktop, ultrawide
- 📧 **EmailJS Contact Form** — Working contact form with email delivery
- 🎨 **Premium Design System** — Custom fonts (Syne + DM Sans + JetBrains Mono), glassmorphism, gradients

## 🚀 Quick Start

```bash
# Clone or extract the project
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles, custom fonts, animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page
├── components/
│   ├── canvas/
│   │   └── ParticleCanvas.tsx   # Interactive particle system
│   ├── layout/
│   │   ├── Navbar.tsx           # Animated navbar with mobile menu
│   │   └── Footer.tsx           # Cinematic footer
│   ├── providers/
│   │   └── SmoothScroll.tsx     # Lenis + GSAP ScrollTrigger setup
│   ├── sections/
│   │   ├── Hero.tsx             # Hero with spotlight, rotating words
│   │   ├── About.tsx            # About with trait cards & education
│   │   ├── Experience.tsx       # Animated timeline
│   │   ├── Projects.tsx         # Expandable project showcase
│   │   ├── Skills.tsx           # Skill bars + tech marquee
│   │   ├── Stats.tsx            # Animated counters + achievements
│   │   └── Contact.tsx          # EmailJS contact form
│   └── ui/
│       ├── CustomCursor.tsx     # Magnetic cursor
│       └── Loader.tsx           # Cinematic page loader
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🎨 Design System

- **Primary Font**: Syne (Display headings)
- **Body Font**: DM Sans (Body text)
- **Mono Font**: JetBrains Mono (Code, labels, tags)
- **Color Palette**:
  - Background: `#050508` (void)
  - Accent: `#7b6ef6` (purple)
  - Accent 2: `#4facfe` (electric blue)
  - Neon: `#00f5d4` (teal)

## ⚙️ Configuration

### EmailJS Setup
The contact form uses your existing EmailJS credentials:
- Service ID: `service_33835s5`
- Template ID: `template_bfkm298`
- Public Key: `GjJOuxhCRTwfz37cu`

To update, edit `/components/sections/Contact.tsx`.

## 🌐 Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` | React framework |
| `framer-motion` | Declarative animations |
| `gsap` | Timeline & scroll animations |
| `lenis` | Smooth scroll |
| `@emailjs/browser` | Contact form emails |
| `lucide-react` | Icons |
| `tailwindcss` | Utility-first CSS |

---

Built with ♥ by Arvind Bhandari
