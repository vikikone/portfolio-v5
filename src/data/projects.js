export const PROJECTS = [
  {
    id: "karto-android",
    date: "2025",
    title: "Karto",
    desc: "Karto is an Android mobile application built with Kotlin that helps users plan and manage trips in an intuitive and practical way.",
    link: "",
    github: "https://github.com/vikikone/Karto",
    category: "Android Application",
    stats: [ 
      { value: "2", label: "Routing Modes" },
      { value: "5+", label: "Google APIs" },
      { value: "4", label: "Developers" }
    ],
    bullets: [
      "Built a user-friendly interface with Jetpack Compose.",
      "Integrated Google Maps for navigation and location tracking.",
      "Used Room for local data storage.",
      "Added offline access to trip information.",
      "Optimized responsiveness across Android devices."
    ],
    images: ["/projects/karto-1.gif", "/projects/karto-2.png", "/projects/karto-3.gif"],
    stack: [
      { layer: "Client", items: ["Kotlin", "Android SDK", "Jetpack Compose"] },
      { layer: "Database", items: ["Room"] },
      { layer: "API", items: ["Google Maps"] }
    ]
  },
  {
    id: "book-garden",
    date: "2022",
    title: 'Book Garden',
    desc: "Online bookshop dedicated to selling a wide range of new books. The website has a login system, a shopping cart, and review functionality.",
    live: "https://book-garden-be.onrender.com/",
    github: "https://github.com/vikikone/Book-Garden-BE",
    category: "Online Web Shop",
    stats: [
      { value: "33", label: "API Endpoints" },
      { value: "6", label: "Data Resources" },
      { value: "5", label: "UI Libraries" }
    ],
    bullets: [
      "Designed the UI/UX in Figma.",
      "Built the entire backend solo with Node.js and Express (MVC).",
      "Designed the MongoDB database and models with Mongoose.",
      "Created a REST API with 33 endpoints and JWT authentication.",
      "Tested the API with Jest and Supertest.",
      "Documented the API with Swagger."
    ],
    images: ["/projects/book-garden-1.png", "/projects/book-garden-2.png", "/projects/book-garden-3.jpg", "/projects/book-garden-4.jpg"],
    stack: [
      { layer: "Client", items: ["React", "TailwindCSS", "React Slider", "React Toastify"] },
      { layer: "Server", items: ["Node.js", "Express", "JWT", "Swagger", "Jest", "Supertest"] },
      { layer: "Database", items: ["MongoDB", "Mongoose"] },
      { layer: "Deploy", items: ["Render", "Docker"] }
    ]
  },
  {
    id: "minimal-notepad",
    title: 'Minimal Notepad',
    desc: "Minimal Notepad is a JavaFX and Spring Boot-based desktop application designed to take, organize and share notes.",
    github: "https://github.com/vikikone/Minimal-Notepad",
    category: "Desktop Application",
    stats: [
      { value: "29", label: "API Endpoints" },
      { value: "4", label: "Languages" },
      { value: "5", label: "Months" }
    ],
    bullets: [
      "Built a REST API with Spring Boot and Java 17.",
      "Implemented JWT authentication and secure endpoints.",
      "Designed the MariaDB database with Hibernate JPA.",
      "Added notes, groups and categories with full CRUD.",
      "Localized the backend in English, Finnish, Russian and Chinese.",
      "Set up CI/CD with Docker, Jenkins and SonarQube, and tested with JUnit 5 and JaCoCo."
    ],
    images: ["/projects/minimal-notepad-1.png", "/projects/minimal-notepad-2.png", "/projects/minimal-notepad-3.png", "/projects/minimal-notepad-4.png"],
    stack: [
      { layer: "Client", items: ["JavaFX"] },
      { layer: "Server", items: ["Java 17", "Spring Boot", "Hibernate JPA", "JWT", "JUnit 5"] },
      { layer: "Database", items: ["MariaDB"] },
      { layer: "DevOps", items: ["Docker", "Jenkins", "SonarQube", "JaCoCo", "Checkstyle"] }
    ]
  },
  {
    id: "tennis-club-webpage",
    title: "Tennis Club",
    desc: "A modern webpage for a local tennis club. The website has calendar and booking functionality.",
    github: "https://github.com/vikikone/tennis-club-website",
    live: "https://jarvenpaa-tennis.vercel.app/",
    category: "Web Application",
    stats: [
      { value: "11", label: "Pages" },
      { value: "2", label: "Languages" }
    ],
    bullets: [
      "Built the website for a tennis club with React, Vite and TypeScript.",
      "Designed a responsive interface with Tailwind CSS.",
      "Added a photo gallery with React PhotoSwipe.",
      "Used Font Awesome and Heroicons for the icons.",
      "Containerized the app with Docker and automated workflows with GitHub Actions.",
      "Deployed the site on Vercel."
    ],
    images: ["/projects/tennis-club-1.png", "/projects/tennis-club-2.png", "/projects/tennis-club-3.png"],
    stack: [
      { layer: "Client", items: ["React", "TypeScript", "TailwindCSS"] },
      { layer: "Deploy", items: ["Vercel"] }
    ]
  }
];