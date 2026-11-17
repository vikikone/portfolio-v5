export const PROJECTS = [
  {
    id: "karto-android",
    date: "2025",
    title: "Karto Android App",
    desc: "Karto is an Android mobile application built with Kotlin that helps users plan and manage trips in an intuitive and practical way.",
    link: "",
    github: "https://github.com/Viktoriia-code/Karto",
    category: "Mobile Application",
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
    stack: [{ layer: "Client", items: ["Kotlin", "Android SDK", "Jetpack Compose", "Room", "Google Maps"] },]
  },
  {
    id: "book-garden",
    date: "2022",
    title: 'Online shop "Book Garden"',
    desc: "Online bookshop dedicated to selling a wide range of new books. The website has a login system, a shopping cart, and review functionality.",
    live: "https://book-garden-be.onrender.com/",
    github: "https://github.com/Viktoriia-code/Book-Garden-BE",
    category: "Online Shop",
    stats: [
      { value: "33", label: "API Endpoints" },
      { value: "6", label: "Data Resources" },
      { value: "5", label: "UI Libraries" }
    ],
    bullets: [
      "Built a responsive storefront UI with React and TailwindCSS.",
      "Implemented client-side routing and site navigation with React Router DOM.",
      "Added price range filtering with React Slider.",
      "Gave users instant feedback on actions with React Toastify notifications.",
      "Used Iconify for consistent icons across the interface."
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
    id: "memory-game",
    date: "2022",
    title: "Memory game",
    desc: "Web game where players guess a number between 1 and 10, with the game offering hints if the correct number is higher or lower.",
    place_name: "KEUDA",
    location: "Kerava, Finland",
    image_src: "/projects/memory-game.png",
    link: "https://viktoriia-code.github.io/Java_Script/Ryhm%C3%A4ty%C3%B6t/Project5-Muistipeli/index.html",
    code_link: "https://github.com/Viktoriia-code/Java_Script/tree/main/Ryhm%C3%A4ty%C3%B6t/Project5-Muistipeli",
    category: "Game",
    stats: [],
    bullets: [],
    images: [],
    stack: [{ layer: "Client", items: ["HTML", "CSS", "JavaScript"] },]
  },
  {
    id: "cafe-webpage",
    date: "2023",
    title: "Coffee House",
    desc: "Analog webpage for a cafe. ☕ The website has responsiveness for tablet and mobile devices and interactivity.",
    place_name: "RS School",
    location: "Kerava, Finland",
    image_src: "/projects/cafe_webpage.png",
    link: "https://viktoriia-code.github.io/RS_Stage1-Coffee-house/",
    code_link: "https://github.com/Viktoriia-code/RS_Stage1-Coffee-house",
    category: "Web Application",
    stats: [],
    bullets: [],
    images: [],
    stack: [{ layer: "Client", items: ["HTML", "CSS", "JavaScript"] },]
  },
  {
    id: "plants-webpage",
    date: "2022",
    title: "Plants",
    desc: "Landing page of the site, which offers its services for growing plants in the garden and care for them, it is made adaptive and interactive. 🌱",
    place_name: "RS School",
    location: "Kerava, Finland",
    image_src: "/projects/plants_webpage.png",
    link: "https://viktoriia-code.github.io/RS_Stage0-Plants/",
    code_link: "https://github.com/Viktoriia-code/RS_Stage0-Plants",
    category: "Web Application",
    stats: [],
    bullets: [],
    images: [],
    stack: [{ layer: "Client", items: ["HTML", "CSS", "JavaScript"] },]
  },
  {
    id: "suitcase-adventure-game",
    date: "2024",
    title: "Suitcase Adventure",
    desc: "Web game that blends entertainment with environmental education, where players explore global destinations, aiming to reduce their carbon footprint while receiving feedback on their travel emissions.",
    place_name: "Metropolia UAS",
    location: "Espoo, Finland",
    image_src: "/projects/suitcase_adventure.png",
    code_link: "https://github.com/Viktoriia-code/suitcase-adventure-web",
    category: "Game",
    stats: [],
    bullets: [],
    images: [],
    stack: [{ layer: "Client", items: ["HTML", "CSS", "JavaScript"] }, { layer: "Server", items: ["SQL", "Python", "API"] }]
  },
];