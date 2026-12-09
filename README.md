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

- **Home:** A brief introduction about me.
- **About:** My background, education, and professional experience.
- **Projects:** A selection of my software development projects.
- **Archive:** Previous versions of my portfolio at `/portfolios/`.
- **Contact:** Ways to get in touch with me.
- **Not found:** A custom 404 page for unknown paths, with links back home and to the archive.

## Project Architecture

The site is a React single-page application built with Vite. `src/main.jsx` mounts the app, and `src/App.jsx` selects the main portfolio, archive (`/portfolios`), or not-found view based on the pathname. If a host routes unknown paths to `index.html`, the app renders its React not-found view. `public/404.html` is a standalone fallback for hosts that serve a 404 document directly, before the React app can load.

The 404 page includes home and archive links, plus the slide-out theme and animation controls. The static page uses the same saved theme and motion preferences as the app.

```text
src/
├── App.jsx                 # App composition, theme and page selection
├── main.jsx                # React entry point
├── components/
│   ├── layout/             # Shared header, footer and section layout
│   ├── sections/           # Portfolio page sections
│   └── ui/                 # Reusable presentation components
├── data/                   # Portfolio content and configuration
├── hooks/                  # Reusable React state and behavior
├── styles/                 # Component-specific stylesheets
├── utils/                  # Shared helper functions
├── App.css                 # App-level styles
└── index.css               # Global styles
```

## How to Run

Clone the repository, navigate to the project directory, and install dependencies:

```bash
git clone https://github.com/Viktoriia-code/portfolio-v5.git
cd portfolio-v5
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the website.
