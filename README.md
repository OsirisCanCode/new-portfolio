# Ronit Mexson | Interactive Developer Portfolio

A stunning, highly-interactive developer portfolio website built to showcase projects, skills, and certifications with a premium, engaging user experience. 

## ✨ Key Features

- **Custom Scroll Architecture**: Utilizes GSAP and `ScrollTrigger` for a unique, staggered "FlowArt" scroll experience where sections pin and rotate into view.
- **Instant First Paint**: No splash screen. The hero renders immediately, with the site font self-hosted and the hero photo served as WebP.
- **Skills Matrix**: Six categories with brand icons and a 4-step proficiency meter that fills in a staggered waterfall when the grid scrolls into view, plus a "currently exploring" roadmap row. Edit everything in one data array in `SkillsSection.tsx`.
- **Section Navigation**: A floating nav (top-right on desktop, bottom on mobile) that tracks the active section and supports deep links like `/#skills`.
- **Fully Responsive Layout**: Thoughtfully crafted to look incredible across all devices using modern CSS fluid typography (`clamp`), flex/grid layouts, and Tailwind v4.
- **Accessible Interactions**: Keyboard-navigable project tabs (arrow keys), a certificate viewer with Escape / arrow-key support and focus return, visible focus rings, and AA-contrast text.
- **SEO Ready**: Descriptive title and meta, Open Graph / Twitter card image, JSON-LD, `sitemap.xml` and `robots.txt`.
- **Performance Focused**: Built with Vite and React for ultra-fast load times and hot module replacement.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation Engine**: [GSAP](https://gsap.com/) & ScrollTrigger
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) (Simple Icons)
- **Font**: Plus Jakarta Sans (self-hosted via Fontsource)
- **Hosting**: [Cloudflare Pages](https://pages.cloudflare.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 📂 Project Structure

```
src/
├── assets/                  # Hero photo (WebP)
├── components/
│   ├── ui/
│   │   └── story-scroll.tsx # The core GSAP scroll-jacking container component
│   ├── demo.tsx             # The main portfolio page (hero, projects, certifications, contact)
│   ├── SkillsSection.tsx    # Skills data + matrix
│   └── SiteNav.tsx          # Floating section navigation
├── lib/
│   └── scroll.ts            # Section lookup / scroll helpers that respect GSAP pins
├── App.tsx                  # Root component
├── index.css                # Global CSS, theme tokens, browser-surface styling
└── main.tsx                 # React DOM render entry point
public/
├── certificates/            # Certificate images (WebP)
├── _headers                 # Cloudflare Pages cache + security headers
├── og-image.png             # Social share card
├── robots.txt
└── sitemap.xml
```

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/ronitmexson2924/new-portfolio.git
   cd new-portfolio
   ```

2. **Install dependencies**:
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   This will start the local server, usually accessible at `http://localhost:5173`.

4. **Build for production**:
   ```bash
   npm run build
   ```
   This will generate optimized static files in the `dist` folder.

## ☁️ Deployment

The site is deployed on **Cloudflare Pages** from the `main` branch of this repository and served at [ronitmexson.xyz](https://ronitmexson.xyz).

| Setting | Value |
|---|---|
| Framework preset | Vite (React) |
| Build command | `npm run build` |
| Build output directory | `dist` |

Every push to `main` triggers a production deploy; other branches get preview URLs. `dist/` is build output and is not committed.

## 📱 Responsive Breakpoints

The app uses Tailwind's standard breakpoints alongside custom fluid typography:
- `xs` (>= 400px): Custom variant added via `index.css`
- `sm` (>= 640px)
- `lg` (>= 1024px)

## 👤 Author

**Ronit Mexson**  
*MERN Stack Developer & AI Enthusiast*
- GitHub: [@ronitmexson2924](https://github.com/ronitmexson2924)
- LinkedIn: [Ronit Mexson](https://www.linkedin.com/in/ronit-mexson/)

---
*Built with passion and modern web technologies.*
