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

## Project Architecture

The site is a React single-page application built with Vite. `src/main.jsx` mounts the app, and `src/App.jsx` composes the shared layout and page sections. The archive view is selected when the pathname is `/portfolios`; otherwise, the main portfolio sections are rendered.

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

- **Content:** The modules in `src/data/` provide the profile, projects, skills, navigation, and other content rendered by the sections.
- **Behavior:** Hooks in `src/hooks/` encapsulate interactions such as scrolling, carousel state, persistent preferences, and reveal effects. Helpers in `src/utils/` provide shared functions.
- **Presentation:** `src/components/sections/` contains the main page sections, `src/components/layout/` provides shared page structure, and `src/components/ui/` contains reusable interface elements.
- **Assets and styling:** Static images and icons are in `public/`; global and app-wide styles are in `src/index.css` and `src/App.css`, with component styles in `src/styles/`.
- **Imports:** The `@` alias in `vite.config.js` points to `src/`, allowing imports such as `@/components/...`.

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
