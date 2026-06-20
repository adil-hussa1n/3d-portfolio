# 🚀 3D Portfolio - Adil Hussain

An interactive developer portfolio packed with 3D animations, smooth transitions, and a space-themed aesthetic. This portfolio features a fully interactive 3D keyboard where each keycap represents a technical skill.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/adil-hussa1n/3d-portfolio)

![Portfolio Preview](https://github.com/adil-hussa1n/3d-portfolio/blob/main/public/assets/projects-screenshots/exploreconnect.jpg?raw=true)

## ✨ Features

- **Interactive 3D Keyboard** — Custom Spline keyboard where each keycap represents a skill, revealing titles and descriptions on hover/press.
- **Buttery Animations** — GSAP + Framer Motion powered scroll, hover, and reveal animations.
- **Space Theme** — Floating particles on a dark canvas for a cosmic vibe.
- **Light & Dark Mode** — Full theme support with disclaimer alerts.
- **Responsive Layout** — Fully optimized for mobile, tablet, and desktop screens.
- **Contact Form** — Email delivery via Resend.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js, React, TypeScript |
| **Styling** | Tailwind CSS, Shadcn UI, Aceternity UI |
| **Animation** | GSAP, Framer Motion |
| **3D** | Spline Runtime |
| **Email** | Resend |
| **Misc** | Lenis (smooth scroll), Zod, next-themes |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**

    ```bash
    git clone https://github.com/adil-hussa1n/3d-portfolio.git
    cd 3d-portfolio
    ```

2. **Install dependencies:**

    ```bash
    npm install --legacy-peer-deps
    ```

3. **Set up environment variables:**

    Copy `.env.example` to `.env.local` and fill in the values:

    ```bash
    cp .env.example .env.local
    ```

    | Variable | Required | Description |
    |---|---|---|
    | `RESEND_API_KEY` | Yes | API key from [Resend](https://resend.com) for the contact form |
    | `NEXT_PUBLIC_WS_URL` | No | WebSocket server URL for realtime features (optional) |
    | `UMAMI_DOMAIN` | No | Umami analytics script URL |
    | `UMAMI_SITE_ID` | No | Umami website ID |

4. **Run the development server:**

    ```bash
    npm run dev
    ```

5. Open [http://localhost:3000](http://localhost:3000) to view it.

---

## 🎨 Personalization

All personal info is centralized in [`src/data/config.ts`](src/data/config.ts). Edit this file to rebrand the portfolio details:

```ts
const config = {
  title: "Your Name | Your Title",
  description: {
    long: "Your long description for SEO...",
    short: "Your short description...",
  },
  keywords: ["your", "keywords"],
  author: "Your Name",
  email: "you@example.com",
  site: "https://yoursite.com",
  githubUsername: "your-github-username",
  githubRepo: "your-repo-name",
  social: {
    twitter: "https://x.com/you",
    linkedin: "https://linkedin.com/in/you",
    github: "https://github.com/you",
  },
};
```

---

## ⌨️ 3D Keyboard Settings

The 3D keyboard keycaps are loaded from a Spline file. To update the skills displayed on the keyboard:

1. **Import** the `public/assets/skills-keyboard.spline` file into [Spline](https://spline.design/)
2. **Unhide** the keycap objects you want to edit
3. **Update** the logo images on each keycap to your new skill icons
4. **Rename** each keycap object to match the skill's name field in `src/data/constants.ts` (e.g. `js`, `react`, `docker`)
5. **Export** the scene and overwrite `public/assets/skills-keyboard.spline`

---

## 🚀 Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/adil-hussa1n/3d-portfolio)

To deploy your own:
1. Push your code to a GitHub repository.
2. Connect the repository to [Vercel](https://vercel.com).
3. Add your environment variables in the Vercel dashboard.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

Based on the open-source 3D portfolio template by [Naresh Khatri](https://github.com/Naresh-Khatri/3d-portfolio).
