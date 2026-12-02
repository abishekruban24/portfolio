# Abishek Ruban — Personal Developer Portfolio

A placement-focused, modern developer portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide React**.

## Features

- **Centralized Configuration (`src/config/portfolio.ts`)**: Edit personal info, availability badge, email, LinkedIn, resume PDF path, skills, featured DevHire details, additional projects, and timeline placeholders in one typed file.
- **Featured DevHire Showcase & Case Study (`/projects/devhire`)**: Prominent showcase with Live Demo and GitHub links, interactive screenshot preview tabs, and a dedicated architectural case study route.
- **Honest Placeholder Handling**:
  - **Resume buttons** (Navbar & Hero) stay hidden until `personal.resume.url` points to a valid PDF inside `public/`.
  - **Email & LinkedIn** render clean non-broken placeholders until configured; Copy Email activates automatically once an email is set.
  - **Additional project links** stay hidden until repository or live URLs are configured.
- **Accessibility & Performance**: Semantic HTML, skip-to-content link, keyboard-accessible mobile drawer, `prefers-reduced-motion` support (`MotionConfig reducedMotion="user"`), SEO metadata, Open Graph image generation, `robots.txt`, and `sitemap.xml`.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Linting**: ESLint (`eslint-config-next`)

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customizing Your Details

Open [`src/config/portfolio.ts`](src/config/portfolio.ts) to update:

1. **Resume PDF**:
   - Place your resume PDF at `public/resume.pdf`.
   - Set `personal.resume.url` to `"/resume.pdf"`.
   - Both the Navbar **Resume** button and Hero **Download Resume** button will appear automatically.
2. **Email & LinkedIn**:
   - Set `personal.links.email` to your email address to enable `mailto:` and one-click **Copy Email**.
   - Set `personal.links.linkedin` to your LinkedIn profile URL.
3. **Education, Internships & Certifications**:
   - Update `timeline.items` with your college name, degree, graduation year, verified internships, and certifications.
4. **DevHire Screenshots**:
   - Place screenshots in `public/images/devhire/` (e.g., `dashboard.png`, `workspace.png`, `evaluation.png`).
   - Set `imageSrc` on each entry in `featuredProject.screenshots` (e.g., `"/images/devhire/dashboard.png"`).

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

This project is ready for zero-configuration deployment on Vercel. Connect the repository in Vercel or run `vercel` when ready to publish.
