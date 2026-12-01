# Arnav Singh — Portfolio

> **Note:** This portfolio has been superseded by a new version at [https://zeus1205-arnav-singh.static.hf.space/](https://zeus1205-arnav-singh.static.hf.space/)

Single-page founder portfolio showcasing projects, experience, and skills. Built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Live Sites

- **Vercel (Primary):** [https://portfolio-arnav-singh.vercel.app](https://portfolio-arnav-singh.vercel.app)
- **GitHub Pages:** [https://code-gamerr.github.io/Portfolio/](https://code-gamerr.github.io/Portfolio/)
- **New Portfolio:** [https://zeus1205-arnav-singh.static.hf.space/](https://zeus1205-arnav-singh.static.hf.space/)

## ✨ Features

- **Dynamic Hero:** Rotating taglines with smooth animations
- **Project Showcase:** StayID flagship product + hackathon builds
- **Bento Grid About:** Interactive tiles for education, experience, skills, and achievements
- **Command Palette:** Quick navigation with keyboard shortcuts (Ctrl/Cmd + K)
- **Smooth Scrolling:** Lenis-powered scroll experience
- **Custom Cursor:** Magnetic hover effects on interactive elements
- **PWA Ready:** Service worker for offline capability
- **Dark Mode:** Sophisticated color scheme optimized for readability
- **Fully Tested:** Vitest + Testing Library with 30+ test cases

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animation:** Framer Motion
- **Smooth Scroll:** Lenis
- **Testing:** Vitest, Testing Library
- **PWA:** vite-plugin-pwa
- **CI/CD:** GitHub Actions (lint, test, security audit, Gitleaks, Semgrep)
- **Deployment:** Vercel, GitHub Pages

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with UI
npm test:ui

# Type check
npm run lint
```

## 🔧 Configuration

### Content Management

All portfolio content is centralized in **`src/content.ts`**:

- Personal information (name, email, social links)
- Hero section text and rotating phrases
- Project details (StayID, MediScan, TruthLens, Zenith-Collab)
- Education and experience
- Skills and stack
- Achievements and leadership roles

### Environment Variables

No environment variables required for basic deployment.

### StayID Screenshots

Place PNG screenshots in `public/stayid/`:

- `landing.png` - Landing page
- `dashboard.png` - Owner dashboard
- `admin.png` - Admin console

## 🚢 Deployment

### Vercel (Recommended)

1. Import the repository to Vercel
2. Configure build settings (auto-detected via `vercel.json`)
3. Deploy

### GitHub Pages

1. Enable GitHub Pages in repository settings
2. Set **Source** to "GitHub Actions"
3. Push to `main` branch to trigger deployment
4. Site will be available at `https://code-gamerr.github.io/Portfolio/`

The GitHub Pages build automatically uses the correct base path (`/Portfolio/`) via the `GITHUB_PAGES` environment variable.

## 🧪 Testing

The project includes comprehensive test coverage:

- **Hero Section:** Content rendering, CTA buttons, quick links
- **About Section:** Bio, education, experience, skills, achievements
- **Work Section:** Project cards, StayID showcase, screenshots
- **Contact Section:** Email, social links, copy functionality
- **App Integration:** Navigation, sections, full page rendering

Run tests with:

```bash
npm test
```

## 🔒 Security

- **npm audit** runs in CI to catch high/critical vulnerabilities
- **Gitleaks** scans for exposed secrets
- **Semgrep** performs static analysis for security issues
- All production dependencies have 0 vulnerabilities

## 📄 License

Personal portfolio - all rights reserved.

## 👤 Author

**Arnav Singh**
- Email: singharnav7763809@gmail.com
- GitHub: [@Arnav112-l](https://github.com/Arnav112-l)
- LinkedIn: [singh-1502-arnav](https://linkedin.com/in/singh-1502-arnav/)
- Portfolio: [New Portfolio](https://zeus1205-arnav-singh.static.hf.space/)

---

Built with ❤️ by Arnav Singh
