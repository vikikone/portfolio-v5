<h1 align="center">Portfolio V5</h1>

<h4 align="center">My latest and greatest personal portfolio website ✨</h4>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3.1-149ECA?logo=react&logoColor=white" alt="React"></a>
  &nbsp;
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-8.3.8-646CFF?logo=vite&logoColor=white" alt="Vite"></a>
  &nbsp;
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=white" alt="JavaScript"></a>
</p>

## About

My personal portfolio website showcasing my background, experience, technical skills, and projects.

### Pages

- **Home (`/`):** The main portfolio page, with sections for the introduction, background, research, projects, skills, and contact.
- **Portfolio archive (`/portfolios`):** Previous portfolio versions, with image previews, an enlarged-image dialog, and a link back to the current portfolio.
- **Not found:** A custom page for unknown paths, with links to the home page and portfolio archive.

## Analytics

The site uses Vercel Web Analytics to report anonymized visitor counts and page views. Enable Analytics in the Vercel project dashboard; data is collected after deployment.

## Project Architecture

The site is a React single-page application built with Vite. `src/main.jsx` mounts the app, and `src/App.jsx` provides the shared language context, initializes the saved language, theme, and motion preferences, and selects a page from the current pathname. The app handles `/` as the home page, `/portfolios` as the archive, and other paths as not found; it does not use a routing library.

The home and archive pages share the site header and footer. The React not-found page uses the display controls without the shared header or footer. If a host serves a 404 document directly instead of loading the app, `public/404.html` provides a standalone fallback with home and archive links and reads the saved theme and motion preferences.

```text
src/
├── App.jsx                 # Shared app state and pathname-based page selection
├── main.jsx                # React entry point and global stylesheet
├── localization.jsx        # Language context and translation helpers
├── components/
│   ├── layout/             # Shared header, footer, and section layout
│   ├── pages/              # Home, archive, and not-found page compositions
│   ├── sections/           # Home page content and portfolio archive
│   └── ui/                 # Reusable interface components
├── data/                   # Portfolio content, navigation, icons, and palettes
├── hooks/                  # Reusable state and browser behavior
├── assets/                 # Imported images and assets
├── styles/                 # Component-specific stylesheets
├── utils/                  # Shared helper functions
├── App.css                 # App-level styles
└── index.css               # Global styles

public/
└── 404.html                # Standalone fallback for hosts serving a 404 document
```

## How to Run

Clone the repository, navigate to the project directory, and install dependencies:

```bash
git clone https://github.com/vikikone/portfolio-v5.git
cd portfolio-v5
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the website.
