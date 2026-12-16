# WELC Portfolio

A responsive portfolio website built with Figma Make, React, TypeScript, Vite, and Tailwind CSS.

## Highlights

- Responsive single-page portfolio
- Light and dark themes with a saved preference
- WCAG 2.2 accessibility audit completed with identified issues remediated
- Keyboard-accessible navigation and mobile menu
- Visible focus indicators, skip navigation, and reduced-motion support
- Accessible status announcements and descriptive link names

## Accessibility Audit

The portfolio was audited against WCAG 2.2 Level AA using a combination of source review and contrast-ratio measurements. The audit covered:

- Color contrast in light and dark themes
- Keyboard and focus behavior
- Mobile navigation and reflow
- Accessible names, roles, states, and status messages
- Semantic headings, lists, landmarks, and page language
- Reduced-motion behavior and target sizing

Automated checks do not replace testing with people with disabilities. Browser, assistive-technology, screen-reader, and manual zoom testing should remain part of ongoing accessibility validation.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The deployment workflow runs on pushes to the default branch and can also be started manually.

## Formatting

```bash
npm run format
```

## Project Structure

```text
src/
├── App.tsx      # Portfolio content and React components
├── index.css    # Global, responsive, and theme styles
└── main.tsx     # Application entry point
```