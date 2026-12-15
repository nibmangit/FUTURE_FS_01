export const PROJECTS = [
  {
    title: "Simple Baby's Learning Website",
    description: 'This is a simple website for kids to learn the alphabets and numbers. It is a fully functional with sound.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    imagePlaceholder: '/projectScreenshots/baby-teach.png',
    githubLink: '#',
    demoLink: 'https://nibbabyteach.netlify.app/',
  },
  {
    title: 'Simple React TODO App',
    description: 'A React-based TODO application for managing tasks efficiently. Users can add and delete tasks with a responsive UI and local storage for persistence.',
    techStack: ['React', 'CSS'],
    imagePlaceholder: '/projectScreenshots/todo.png',
    githubLink: 'https://github.com/nibmangit/todo-app',
    demoLink: 'https://nibmangit.github.io/todo-app/',
  },
  {
    title: 'Smart Event Hub',
    description: 'Smart Event Hub is a full-stack event management platform built with React, Tailwind CSS, and Django REST Framework. Users can create, update, and delete their own events, view events created by others, and RSVP to events.',
    techStack: ["React", "Tailwind CSS", "Django REST Framework", "JWT Authentication", "MySQL"],
    imagePlaceholder: '/projectScreenshots/event.png',
    githubLink: 'https://github.com/nibmangit/Event-hub-frontend',
    demoLink: 'https://event-hub-front.netlify.app/',
  },
  {
    title: "Quastion and Answer-S-P",
    description:
      "A question-answer student platform built with React and Django DRF, allowing users to post questions, answer, and interact securely with JWT authentication.",
    techStack: ["React", "Tailwind CSS", "Django", "DRF", "Axios", "Django channels", "Readis", "websocket"],
    imagePlaceholder: "/projectScreenshots/qa.png",
    githubLink: "https://github.com/nibmangit/QandA-Platform",
    demoLink: "https://qand-a-platform.vercel.app/",
  }, 
  {
  title: "Mini Tech Full Stack E-Commerce Platform",
  description:
    "A full-stack e-commerce platform built with React and Django REST Framework featuring customer shopping experience, JWT authentication, cart & checkout flow, Chapa payment integration, and a secure admin dashboard with analytics, product/category management, order tracking, user management, filtering, search, ordering, and pagination.",
  techStack: [  "React (Vite)", "Tailwind CSS",  "Django", "Django REST Framework",  "JWT Authentication", "Axios", "Context API", "React Router", "Cloudinary", "Chapa Payment" ],
  imagePlaceholder: "/projectScreenshots/minitech.png", 
  githubLink: "https://github.com/nibmangit/FUTURE_FS_02", 
  demoLink: "https://future-fs-02-mini-store.vercel.app/",
},
{
  title: "CyberBeat Music Platform",
  description:
    "A neo-futuristic music streaming UI inspired by Spotify, built with React and Tailwind CSS. The project focuses on advanced UI/UX, glassmorphism, neon effects, responsive layouts, SEO-friendly semantic structure, and performance optimization as part of the Future Interns Task 3.",
  techStack: ["React (Vite)", "Tailwind CSS v4", "Firebase", "Firestore"],
  imagePlaceholder: "/projectScreenshots/cyberbeat.png",
  githubLink: "https://github.com/nibmangit/FUTURE_FS_03",
  demoLink: "https://future-fs-03-spotify-rebrand.vercel.app/"
},

{
  title: "ServiceHub Full Stack Platform",
  description:
    " Service hub is a full stack project built for local service providers and customers. I let the service providers to create a service and the admin review and approves it after that their service will be public and the customer searchs and send a request to that provider and the provider accept it and do the service. ",
  techStack: ["React (Vite)", "Tailwind CSS v4", "Django", "DRF", "Django channel", "Redis", "websocket"],
  imagePlaceholder: "/projectScreenshots/service-hub.png",
  githubLink: "https://github.com/nibmangit/servicehub",
  demoLink: "https://servicehub-fro.vercel.app/"
}

];

export const newProjects = [
  {
    id: "baby-teach",
    title: "Baby Teach — Alphabet Learning Website",
    classification: "foundation",
    category: "Educational Website",
    status: "completed",
    year: 2024,
    featured: false,

    shortDescription:
      "A simple interactive alphabet-learning website designed to help young children recognize letters, explore illustrations, and listen to letter pronunciation.",

    description:
      "Baby Teach is a beginner-level educational web project designed to introduce young children to the English alphabet. Children can select letters from A to Z, view associated illustrations, read descriptions explaining each letter, and listen to the selected letter through audio controls.",

    techStack: ["HTML5", "CSS3", "JavaScript"],

    images: {
      cover: {
        src: "/projectScreenshots/baby-teach/cover.png",
        alt: "Baby Teach — Alphabet Learning Website cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/baby-teach/learning-interface.png",
          alt: "Alphabet learning interface displaying letters and illustrations",
          caption: "Alphabet Learning Interface"
        },
        {
          src: "/projectScreenshots/baby-teach/interactive-feature.png",
          alt: "Selected alphabet letter with its description and illustration",
          caption: "Interactive Letter Learning"
        },
        {
          src: "/projectScreenshots/baby-teach/mobile-view.png",
          alt: "Baby Teach website displayed on a mobile screen",
          caption: "Mobile Responsive View"
        }
      ]
    },

    links: {
      github: null,
      demo: "https://nibbabyteach.netlify.app/"
    },

    collaboration: {
      type: "individual",
      role: "Sole Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Young children need a simple and engaging way to become familiar with English alphabet letters.",

      solution:
        "Created an interactive educational website where children can select alphabet letters, explore related illustrations, read descriptions, and listen to letter pronunciation.",

      architecture: [
        "A lightweight frontend application built with HTML, CSS, and JavaScript."
      ],

      features: [
        "Interactive A–Z alphabet buttons",
        "Letter selection and associated illustrations",
        "Switch-controlled letter descriptions",
        "Audio playback for selected letters",
        "Responsive interface"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the website interface",
        "Implemented interactive alphabet selection",
        "Integrated letter illustrations and descriptions",
        "Implemented audio interaction"
      ],

      learnings: [
        "HTML structure and semantic markup",
        "CSS styling and responsive design",
        "JavaScript DOM manipulation",
        "Event handling and interactive UI development"
      ]
    }
  },

  {
    id: "react-todo-app",
    title: "Simple React TODO App",
    classification: "foundation",
    category: "Productivity Application",
    status: "completed",
    year: 2024,
    featured: false,

    shortDescription:
      "A lightweight React task management application that allows users to add and delete tasks, with localStorage persistence.",

    description:
      "A beginner-friendly task management application built with React and CSS. Users can add new tasks, delete existing tasks, and retain their task data between browser sessions using localStorage. The interface is designed to work across desktop and mobile devices.",

    techStack: [
      "React",
      "JavaScript",
      "CSS3",
      "HTML5",
      "Browser localStorage"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/todo/cover.png",
        alt: "Simple React TODO App cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/todo/multiple-tasks.png",
          alt: "TODO application displaying multiple saved tasks",
          caption: "Task Management Interface"
        },
        {
          src: "/projectScreenshots/todo/task-interaction.png",
          alt: "TODO application showing task interaction",
          caption: "Task Interaction"
        },
        {
          src: "/projectScreenshots/todo/mobile-view.png",
          alt: "Responsive TODO application on a mobile screen",
          caption: "Mobile Responsive View"
        }
      ]
    },

    links: {
      github: "https://github.com/nibmangit/todo-app",
      demo: "https://nibmangit.github.io/todo-app/"
    },

    collaboration: {
      type: "individual",
      role: "Frontend Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Users need a simple way to organize everyday tasks and keep their task lists available when they revisit the application.",

      solution:
        "Developed a lightweight React application that supports task creation and deletion, with browser localStorage for persistent task storage.",

      architecture: [
        "A client-side React application using component-based UI development and browser localStorage for data persistence."
      ],

      features: [
        "Add new tasks",
        "Delete existing tasks",
        "Persist tasks using localStorage",
        "Responsive desktop and mobile interface"
      ],

      challenges: [],

      contributions: [
        "Developed the application interface using React",
        "Implemented task creation and deletion",
        "Integrated localStorage persistence",
        "Designed responsive layouts"
      ],

      learnings: [
        "React components and state management",
        "JavaScript event handling",
        "Browser localStorage",
        "Responsive CSS design",
        "Building interactive frontend applications"
      ]
    }
  },

  {
    id: "smart-event-hub",
    title: "Smart Event Hub",
    classification: "professional",
    category: "Full-Stack Event Management Platform",
    status: "completed",
    year: 2025,
    featured: true,

    shortDescription:
      "A full-stack event management platform where users can create, manage, discover, and RSVP to events.",

    description:
      "Smart Event Hub is a full-stack event management platform developed using React, Tailwind CSS, and Django REST Framework. It allows authenticated users to create, update, and delete their own events, discover events created by other users, manage their profiles, filter available events, and RSVP to events. The application uses JWT authentication and PostgreSQL for data persistence.",

    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Django",
      "Django REST Framework",
      "JWT Authentication",
      "PostgreSQL"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/event-hub/cover.png",
        alt: "Smart Event Hub cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/event-hub/homepage.png",
          alt: "Smart Event Hub homepage displaying available events",
          caption: "Event Discovery Homepage"
        },
        {
          src: "/projectScreenshots/event-hub/event-details.png",
          alt: "Event details and RSVP interface",
          caption: "Event Details"
        },
        {
          src: "/projectScreenshots/event-hub/create-event.png",
          alt: "Event creation form",
          caption: "Event Creation"
        },
        {
          src: "/projectScreenshots/event-hub/user-dashboard.png",
          alt: "User dashboard for managing events",
          caption: "User Dashboard"
        },
        {
          src: "/projectScreenshots/event-hub/mobile-view.png",
          alt: "Smart Event Hub responsive mobile interface",
          caption: "Mobile Responsive View"
        }
      ]
    },

    links: {
      frontend: "https://github.com/nibmangit/Event-hub-frontend",
      backend: "https://github.com/nibmangit/Event-hub-backend",
      demo: "https://event-hub-front.netlify.app/"
    },

    collaboration: {
      type: "individual",
      role: "Full-Stack Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Discovering and managing events can be difficult without a centralized platform where users can publish events and interact with other event organizers.",

      solution:
        "Developed a full-stack event management platform that allows users to publish and manage events, explore community events, maintain profiles, and RSVP to events.",

      architecture: [
        "React frontend communicates with a Django REST Framework backend through REST APIs. JWT handles authentication, while PostgreSQL stores application data."
      ],

      features: [
        "User registration and authentication",
        "JWT-based authentication",
        "User profile management",
        "Create events",
        "Update owned events",
        "Delete owned events",
        "Browse community events",
        "Filter events",
        "RSVP to events"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the React frontend",
        "Implemented backend functionality using Django REST Framework",
        "Developed REST API integration",
        "Implemented JWT authentication",
        "Integrated PostgreSQL data persistence",
        "Built event management and RSVP workflows",
        "Developed responsive user interfaces"
      ],

      learnings: [
        "Full-stack application architecture",
        "React frontend development",
        "Django REST Framework API development",
        "JWT authentication",
        "PostgreSQL database integration",
        "REST API communication",
        "User authentication and authorization",
        "Building responsive applications"
      ]
    }
  },

  {
    id: "qa-student-platform",
    title: "Q&A Student Platform",
    classification: "professional",
    category: "Full-Stack Community & Discussion Platform",
    status: "completed",
    year: 2025,
    featured: true,

    shortDescription:
      "A full-stack student Q&A platform featuring real-time discussions, reputation points, announcements, and secure authentication.",

    description:
      "A full-stack question-and-answer platform built with React and Django REST Framework. Students can ask questions, submit answers, interact through likes and dislikes, and participate in real-time, question-specific discussion rooms. The platform includes JWT authentication, Google OAuth, email password recovery, notifications, reputation points, badges, and announcements.",

    techStack: [
      "React",
      "JavaScript",
      "React Router",
      "Axios",
      "Tailwind CSS",
      "Python",
      "Django",
      "Django REST Framework",
      "JWT Authentication",
      "Google OAuth",
      "Django Channels",
      "WebSockets",
      "Redis",
      "PostgreSQL",
      "SQLite"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/qanda/cover.png",
        alt: "Q&A Student Platform cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/qanda/questions.png",
          alt: "Q&A platform displaying student questions",
          caption: "Question Feed"
        },
        {
          src: "/projectScreenshots/qanda/question-details.png",
          alt: "Question details and submitted answers",
          caption: "Questions and Answers"
        },
        {
          src: "/projectScreenshots/qanda/discussion-room.png",
          alt: "Real-time discussion room for a question",
          caption: "Real-Time Discussion"
        },
        {
          src: "/projectScreenshots/qanda/user-profile.png",
          alt: "User profile with reputation information",
          caption: "User Profile and Reputation"
        },
        {
          src: "/projectScreenshots/qanda/mobile-view.png",
          alt: "Q&A platform displayed on a mobile screen",
          caption: "Responsive Mobile Interface"
        }
      ]
    },

    links: {
      frontend: "https://github.com/nibmangit/QandA-Platform",
      backend: "https://github.com/nibmangit/Q-A-backend",
      demo: "https://qand-a-platform.vercel.app/"
    },

    collaboration: {
      type: "individual",
      role: "Full-Stack Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Students need a centralized platform where they can ask academic questions, share knowledge, discuss problems, and receive feedback from other students.",

      solution:
        "Developed a full-stack student community platform combining question-and-answer functionality, real-time discussion rooms, reputation features, and platform announcements.",

      architecture: [
        "React frontend communicates with a Django REST Framework backend through REST APIs. JWT and Google OAuth provide authentication. Django Channels and WebSockets support real-time discussions. Redis supports the real-time communication layer. PostgreSQL is used in production, while SQLite is used during development."
      ],

      features: [
        "User registration and login",
        "JWT authentication",
        "Google OAuth authentication",
        "Create, edit, and delete questions",
        "Submit answers to questions",
        "Question-specific discussion rooms",
        "Real-time communication using WebSockets",
        "Django Channels integration",
        "Role-based discussion room permissions",
        "Like and dislike questions and answers",
        "Reputation points system",
        "User badges",
        "Notifications",
        "Email-based password recovery",
        "Question search and filtering",
        "Platform announcements"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the React frontend",
        "Developed backend functionality using Django and Django REST Framework",
        "Implemented JWT and Google OAuth authentication",
        "Built question and answer management functionality",
        "Implemented real-time discussion rooms using Django Channels and WebSockets",
        "Implemented role-based discussion room permissions",
        "Integrated reputation, points, and badges",
        "Developed notification and announcement functionality",
        "Implemented email password recovery",
        "Integrated PostgreSQL and SQLite database configurations"
      ],

      learnings: [
        "Full-stack application architecture",
        "Advanced Django REST Framework development",
        "Real-time communication using WebSockets",
        "Django Channels and Redis integration",
        "Authentication and authorization",
        "OAuth integration",
        "Role-based permissions",
        "Database configuration and management",
        "Building interactive community platforms"
      ]
    }
  },

  {
    id: "mini-tech-store",
    title: "Mini Tech E-Commerce Store",
    classification: "professional",
    category: "Full-Stack E-Commerce Platform",
    status: "completed",
    year: 2025,
    featured: true,

    shortDescription:
      "A full-stack e-commerce platform where customers can discover products, manage shopping carts, place orders, and pay securely through Chapa.",

    description:
      "Mini Tech is a full-stack e-commerce platform built with React and Django REST Framework. Customers can browse products, view product details, search and filter available products, create accounts, and authenticate using JWT. The platform supports shopping cart management, checkout, order placement, and Chapa payment integration. Customers can also view their order history and track order status.",

    techStack: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "Axios",
      "Python",
      "Django",
      "Django REST Framework",
      "JWT Authentication",
      "PostgreSQL",
      "Cloudinary",
      "Chapa Payment Integration"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/minitech/cover.png",
        alt: "Mini Tech E-Commerce Store cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/minitech/products.png",
          alt: "Mini Tech storefront displaying available products",
          caption: "Product Discovery"
        },
        {
          src: "/projectScreenshots/minitech/product-details.png",
          alt: "Product details page",
          caption: "Product Details"
        },
        {
          src: "/projectScreenshots/minitech/cart-checkout.png",
          alt: "Shopping cart and checkout interface",
          caption: "Shopping Cart and Checkout"
        },
        {
          src: "/projectScreenshots/minitech/mobile-view.png",
          alt: "Mini Tech storefront displayed on a mobile screen",
          caption: "Responsive Mobile Interface"
        }
      ]
    },

    links: {
      github: "https://github.com/nibmangit/FUTURE_FS_02",
      demo: "https://future-fs-02-mini-store.vercel.app/"
    },

    collaboration: {
      type: null,
      role: null,
      contributors: []
    },

    caseStudy: {
      problem:
        "Customers need a convenient online shopping experience where they can discover products, manage purchases, and complete orders through an integrated payment process.",

      solution:
        "Developed a full-stack e-commerce application with product discovery, customer authentication, shopping cart management, checkout, Chapa payments, and order tracking.",

      architecture: [
        "React and Vite power the customer-facing frontend, which communicates with a Django REST Framework backend through REST APIs. JWT handles authentication, PostgreSQL stores application data, Cloudinary supports product media, and Chapa provides payment integration."
      ],

      features: [
        "Browse available products",
        "View individual product details",
        "Search products",
        "Filter products",
        "Customer registration and login",
        "JWT authentication",
        "Add products to cart",
        "Update cart item quantities",
        "Remove items from cart",
        "Checkout and place orders",
        "Chapa payment integration",
        "View order history",
        "Track order status"
      ],

      challenges: [],

      contributions: [
        "Developed the customer-facing React application",
        "Implemented backend functionality using Django REST Framework",
        "Integrated frontend and backend through REST APIs",
        "Implemented JWT-based customer authentication",
        "Developed product browsing and filtering functionality",
        "Implemented shopping cart management",
        "Developed checkout and order placement workflows",
        "Integrated Chapa payment processing",
        "Implemented customer order history and status tracking",
        "Configured PostgreSQL database deployment"
      ],

      learnings: [
        "Full-stack e-commerce architecture",
        "React application development",
        "Django REST Framework",
        "JWT authentication",
        "Shopping cart and order management",
        "Payment gateway integration",
        "PostgreSQL database management",
        "Frontend and backend deployment"
      ]
    }
  },

  {
    id: "cyberbeat",
    title: "CyberBeat — Spotify-Inspired Music Platform",
    classification: "professional",
    category: "Frontend Music Streaming Interface",
    status: "completed",
    year: 2025,
    featured: true,

    shortDescription:
      "A modern Spotify-inspired music streaming interface featuring music discovery, interactive playback controls, playlists, and responsive layouts.",

    description:
      "CyberBeat is a frontend music streaming platform inspired by Spotify. Built with React, Vite, and Tailwind CSS, it provides a modern music discovery experience with an interactive player, search interface, playlist interface, and responsive layouts. The project focuses on recreating a polished music application experience through modern UI design and frontend interactions.",

    techStack: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS v4",
      "Firebase",
      "Firestore"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/cyberbeat/cover.png",
        alt: "CyberBeat — Spotify-Inspired Music Platform cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/cyberbeat/home.png",
          alt: "CyberBeat music discovery homepage",
          caption: "Music Discovery Interface"
        },
        {
          src: "/projectScreenshots/cyberbeat/player.png",
          alt: "CyberBeat music player interface",
          caption: "Interactive Music Player"
        },
        {
          src: "/projectScreenshots/cyberbeat/library.png",
          alt: "CyberBeat music library and playlist interface",
          caption: "Music Library and Playlists"
        },
        {
          src: "/projectScreenshots/cyberbeat/mobile-view.png",
          alt: "CyberBeat responsive mobile interface",
          caption: "Responsive Mobile Design"
        }
      ]
    },

    links: {
      github: "https://github.com/nibmangit/FUTURE_FS_03",
      demo: "https://future-fs-03-spotify-rebrand.vercel.app/"
    },

    collaboration: {
      type: "individual",
      role: "Frontend Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Music streaming applications require intuitive interfaces that make discovering music, navigating playlists, and controlling playback simple and enjoyable.",

      solution:
        "Created a Spotify-inspired frontend application with a modern music discovery interface, search experience, interactive playback controls, and playlist interface.",

      architecture: [
        "A frontend application built with React and Vite, styled using Tailwind CSS v4. Firebase and Firestore are included in the project technology stack; backend functionality is not claimed."
      ],

      features: [
        "Music browsing and discovery",
        "Music search interface",
        "Play and pause controls",
        "Next and previous track controls",
        "Volume control",
        "Playlist interface",
        "Responsive desktop and mobile layouts"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the music streaming interface",
        "Built music browsing and discovery layouts",
        "Implemented the search interface",
        "Developed interactive music playback controls",
        "Built playlist interface components",
        "Implemented responsive layouts"
      ],

      learnings: [
        "React frontend architecture",
        "Modern component-based UI development",
        "Interactive music player interfaces",
        "Frontend state and interaction management",
        "Responsive design",
        "Tailwind CSS styling"
      ]
    }
  },

  {
    id: "servicehub",
    title: "ServiceHub — Local Services Marketplace",
    classification: "professional",
    category: "Full-Stack Service Marketplace",
    status: "completed",
    year: 2026,
    featured: true,

    shortDescription:
      "A full-stack service marketplace connecting customers with service providers through service listings, approval workflows, service requests, and real-time communication.",

    description:
      "ServiceHub is a full-stack local services marketplace built with React and Django. Service providers can create service listings and submit them for administrator approval. Customers can discover approved services, search and filter listings, and submit service requests. Providers can manage incoming requests, accept or reject them, and perform services. The platform also includes role-based access, real-time communication, notifications, and simulated Fayda identity verification for users applying to become service providers.",

    techStack: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS v4",
      "Python",
      "Django",
      "Django REST Framework",
      "Django Channels",
      "WebSockets",
      "Redis"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/servicehub/cover.png",
        alt: "ServiceHub — Local Services Marketplace cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/servicehub/homepage.png",
          alt: "ServiceHub homepage displaying available services",
          caption: "Service Discovery"
        },
        {
          src: "/projectScreenshots/servicehub/service-details.png",
          alt: "Individual service details page",
          caption: "Service Details"
        },
        {
          src: "/projectScreenshots/servicehub/provider-dashboard.png",
          alt: "Service provider dashboard",
          caption: "Provider Dashboard"
        },
        {
          src: "/projectScreenshots/servicehub/service-request.png",
          alt: "Customer service request interface",
          caption: "Service Request Workflow"
        },
        {
          src: "/projectScreenshots/servicehub/mobile-view.png",
          alt: "Responsive ServiceHub mobile interface",
          caption: "Mobile Experience"
        }
      ]
    },

    links: {
      github: "https://github.com/nibmangit/servicehub",
      demo: "https://servicehub-fro.vercel.app/"
    },

    collaboration: {
      type: "individual",
      role: "Full-Stack Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "Customers need a reliable way to discover local service providers and request services, while providers need a platform to publish their services and manage customer requests.",

      solution:
        "Developed a role-based service marketplace with administrator approval workflows, service discovery, customer requests, provider request management, real-time communication, and simulated Fayda verification.",

      architecture: [
        "React and Vite power the frontend, communicating with a Django REST Framework backend through REST APIs. Django Channels and WebSockets support real-time communication, with Redis supporting the real-time layer. The application uses role-based access to separate customer, provider, and administrator workflows."
      ],

      features: [
        "User registration and login",
        "Role-based access for customers, providers, and administrators",
        "Service provider service creation",
        "Administrator service review and approval",
        "Browse approved services",
        "Search and filter services",
        "Submit customer service requests",
        "Provider request acceptance and rejection",
        "Provider service request management",
        "Service fulfillment workflow",
        "Real-time communication using WebSockets",
        "Notifications for service requests and status changes",
        "Simulated Fayda identity verification for provider applications",
        "Responsive mobile interface"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the frontend using React",
        "Developed backend functionality using Django and Django REST Framework",
        "Implemented role-based access control",
        "Built service creation and administrator approval workflows",
        "Developed service discovery and filtering functionality",
        "Implemented customer service request workflows",
        "Developed provider request management functionality",
        "Integrated real-time communication using Django Channels and WebSockets",
        "Implemented service-related notifications",
        "Developed simulated Fayda verification workflow",
        "Built responsive user interfaces"
      ],

      learnings: [
        "Full-stack marketplace architecture",
        "Role-based access control",
        "Django REST Framework development",
        "Real-time communication with WebSockets",
        "Django Channels and Redis",
        "Multi-role application workflows",
        "Service request lifecycle management",
        "Identity verification workflow design",
        "Responsive frontend development"
      ]
    }
  },

  {
    id: "mini-ecommerce-dashboard",
    title: "Mini E-Commerce Admin Dashboard",
    classification: "professional",
    category: "E-Commerce Administration Dashboard",
    status: "completed",
    year: 2025,
    featured: true,

    shortDescription:
      "A desktop-focused administration dashboard for managing e-commerce products, categories, orders, users, and business analytics.",

    description:
      "Mini E-Commerce Dashboard is an administration interface for an e-commerce platform. It provides authenticated administrators with an overview of store analytics and tools to manage products, categories, customer orders, and registered users. The dashboard supports product CRUD operations, order status management, user management, and searchable, filterable, sortable, and paginated records.",

    techStack: [
      "React",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "Axios",
      "Python",
      "Django",
      "Django REST Framework",
      "JWT Authentication",
      "PostgreSQL",
      "Cloudinary"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/mini-dashboard/cover.png",
        alt: "Mini E-Commerce Admin Dashboard cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/mini-dashboard/products.png",
          alt: "Admin dashboard product management interface",
          caption: "Product Management"
        },
        {
          src: "/projectScreenshots/mini-dashboard/orders.png",
          alt: "Admin dashboard order management interface",
          caption: "Order Management"
        },
        {
          src: "/projectScreenshots/mini-dashboard/users.png",
          alt: "Admin dashboard registered user management interface",
          caption: "User Management"
        }
      ]
    },

    links: {
      github: null,
      demo: null
    },

    collaboration: {
      type: null,
      role: "Full-Stack Developer",
      contributors: []
    },

    caseStudy: {
      problem:
        "E-commerce administrators need a centralized interface to monitor store activity and manage products, orders, categories, and customers efficiently.",

      solution:
        "Developed a desktop-focused administration dashboard featuring analytics, product and category management, order tracking, user management, and advanced record navigation tools.",

      architecture: [
        "A React-based administration interface designed to communicate with e-commerce backend APIs. The project uses a desktop-oriented dashboard layout with authenticated administrative access."
      ],

      features: [
        "Admin login and authentication",
        "Dashboard analytics and statistics",
        "View all products",
        "Create products",
        "Edit products",
        "Delete products",
        "Product category management",
        "View customer orders",
        "Update order status",
        "View registered users",
        "Manage or deactivate users",
        "Search records",
        "Filter records",
        "Sort records",
        "Paginate records"
      ],

      challenges: [],

      contributions: [
        "Designed and developed the administration interface",
        "Implemented admin authentication",
        "Built dashboard analytics and statistics views",
        "Developed product CRUD interfaces",
        "Implemented product category management",
        "Built order management functionality",
        "Developed customer user management interfaces",
        "Implemented search, filtering, sorting, and pagination"
      ],

      learnings: [
        "Admin dashboard architecture",
        "React application development",
        "CRUD interface design",
        "Data table management",
        "Analytics dashboard interfaces",
        "Authentication and authorization",
        "Search, filtering, sorting, and pagination",
        "Desktop-focused interface design"
      ]
    }
  },

  {
    id: "university-clearance-system",
    title: "University Clearance Management System",
    classification: "collaborative",
    category: "University Management System",
    status: "completed",
    year: 2026,
    featured: true,

    shortDescription:
      "A role-based university clearance management system that coordinates student clearance across multiple university offices, with registrar approval, document verification, notifications, and audit logging.",

    description:
      "Developed during the INSA Summer Camp as a collaborative project involving eight team members. The system digitizes the university clearance process through role-based access for students, office officers, registrars, and administrators. Student information is represented using simulated data based on the university's existing Student Information Management System (SIMS). The registrar initiates clearance, individual offices review and approve or flag requirements with comments or reasons, and the registrar provides final approval. Students can track clearance progress and view or download their approved clearance documents. Each document can be verified using a unique verification code entered through the system's verification interface. The platform also includes notifications and administrative audit logging.",

    techStack: [
      "React",
      "JavaScript",
      "Python",
      "Django 6",
      "Django REST Framework",
      "PostgreSQL",
      "SimpleJWT",
      "JWT Authentication",
      "Session Handling"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/university-clearance/cover.png",
        alt: "University Clearance Management System cover image",
        caption: "Project Overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/university-clearance/student-dashboard.png",
          alt: "Student dashboard displaying clearance progress and status",
          caption: "Student Clearance Dashboard"
        },
        {
          src: "/projectScreenshots/university-clearance/office-review.png",
          alt: "University office interface for reviewing and flagging clearance requests",
          caption: "Office Review and Approval"
        },
        {
          src: "/projectScreenshots/university-clearance/registrar-dashboard.png",
          alt: "Registrar dashboard for initiating and managing clearance workflows",
          caption: "Registrar Dashboard"
        },
        {
          src: "/projectScreenshots/university-clearance/admin-audit.png",
          alt: "Administrative audit logs showing recorded system activities",
          caption: "Administrative Audit Logs"
        },
        {
          src: "/projectScreenshots/university-clearance/clearance-document.png",
          alt: "Clearance document with its verification interface",
          caption: "Clearance Document and Verification"
        }
      ]
    },

    links: {
      github: "https://github.com/nibmangit/UNIVERSITY-CLEARANCE-SYSTEM",
      demo: null
    },

    collaboration: {
      type: "group",
      role: "Backend Developer, Integration Lead, and Team Coordinator",
      teamSize: 8,
      contributors: [
        "nibmangit",
        "mkbgeez",
        "tsionkinde",
        "5487th",
        "natanminaleshewa"
      ]
    },

    caseStudy: {
      problem:
        "Traditional university clearance processes involve multiple offices and approval stages, making it difficult to coordinate requirements, monitor student progress, maintain accountability, and verify completed clearance documents.",

      solution:
        "Developed a centralized, role-based clearance management system that coordinates student information, office-level reviews, registrar approval, clearance document generation, unique-code-based verification, notifications, and administrative auditing.",

      architecture: [
        "A React frontend communicates with a Django REST Framework backend through REST APIs. PostgreSQL stores application data, while JWT authentication with session handling manages authenticated access. Role-based permissions separate student, office officer, registrar, and administrator workflows. The backend is organized into accounts, clearance, and notifications applications, with audit logging handled through the notifications application. Student information uses simulated data based on the university's existing SIMS rather than a live SIMS integration."
      ],

      features: [
        "Role-based access control",
        "Student data represented using simulated university SIMS data",
        "JWT authentication with session handling",
        "Separate dashboards for students, office officers, registrars, and administrators",
        "Registrar-initiated clearance",
        "Office-specific access permissions",
        "Office-level clearance review and approval",
        "Clearance flagging with comments and reasons",
        "Student clearance progress tracking",
        "Registrar clearance request management",
        "Final registrar approval",
        "Clearance document generation",
        "Clearance document viewing",
        "Clearance document downloading",
        "Unique verification code generation",
        "Clearance verification through a code input field",
        "Administrative activity logging",
        "Audit log inspection",
        "Notifications for clearance status changes"
      ],

      challenges: [],

      contributions: [
        "Led backend development using Django and Django REST Framework",
        "Designed and implemented role-based access control and permissions",
        "Developed student, office officer, registrar, and administrator workflows",
        "Implemented registrar-initiated clearance and final approval processes",
        "Developed office-specific clearance review and flagging functionality",
        "Implemented clearance progress tracking",
        "Developed clearance document access and verification functionality",
        "Implemented unique-code-based document verification",
        "Contributed to administrative audit logging",
        "Integrated notification functionality",
        "Integrated backend and frontend components",
        "Coordinated team tasks and distributed development responsibilities",
        "Managed branch-based development and pull request integration"
      ],

      learnings: [
        "Role-based application architecture",
        "Complex multi-stage approval workflows",
        "Django REST Framework development",
        "JWT authentication and session handling",
        "Authentication and authorization",
        "Office-specific permission design",
        "Document generation and verification workflows",
        "Audit logging and accountability",
        "Backend and frontend integration",
        "Collaborative Git and GitHub workflows",
        "Technical leadership and task coordination",
        "Building institutional management systems"
      ]
    }
  },

  {
    id: "bingo-telegram-mini-app",
    title: "Bingo Telegram Mini App",
    classification: "collaborative",
    category: "Mobile Application",
    status: "in-progress",
    year: 2026,
    featured: true,

    shortDescription:
      "A mobile-first Telegram Bingo gaming application featuring scheduled games, ticket purchasing, real-time gameplay, multilingual audio announcements, and automated winner detection.",

    description:
      "A collaborative Telegram Mini App project designed for real-world Bingo gaming. Players can browse available games, purchase tickets, participate in scheduled live games, monitor their tickets in real time, and receive rewards when their tickets match the winning patterns. The application supports Amharic and English number announcements, wallet requests, player profiles, and winnings-based rankings.",

    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Context API",
      "Socket.IO",
      "Backend API Integration",
      "Telegram Mini Apps"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/bingo-mini-app/cover.png",
        alt: "Bingo Telegram Mini App home screen",
        caption: "The mobile-first Bingo gaming experience"
      },
      gallery: [
        {
          src: "/projectScreenshots/bingo-mini-app/game-interface.png",
          alt: "Bingo game ticket selection interface",
          caption: "Game interface and ticket selection"
        },
        {
          src: "/projectScreenshots/bingo-mini-app/live-play.png",
          alt: "Live Bingo gameplay interface",
          caption: "Real-time Bingo gameplay"
        },
        {
          src: "/projectScreenshots/bingo-mini-app/wallet.png",
          alt: "Bingo wallet interface",
          caption: "Wallet and transaction requests"
        }
      ]
    },

    links: {
      github: null,
      telegram: "https://t.me/ethiopia_game_zone_bot"
    },

    collaboration: {
      type: "group",
      teamSize: 2,
      role: "Frontend Developer",
      contributors: [
        "nibmangit",
        "minyamirkelemu"
      ]
    },

    caseStudy: {
      problem:
        "Provide an accessible mobile Bingo gaming experience through Telegram, with scheduled games, ticket management, multilingual announcements, and real-time gameplay.",

      solution:
        "Developed a mobile-first Telegram Mini App interface using React and Tailwind CSS, organized with multiple React Context providers for application state and integrated with a backend through APIs and Socket.IO.",

      architecture: [
        "React-based mobile frontend",
        "Context-based state management",
        "Authentication, wallet, game, and UI contexts",
        "Backend API communication",
        "Socket.IO real-time communication"
      ],

      features: [
        "Browse available Bingo games",
        "Select numbers and purchase tickets",
        "Scheduled automatic gameplay",
        "Automatic checking of purchased tickets",
        "Winning-pattern detection",
        "Automatic winner reward handling",
        "Live called-number display",
        "Audio announcements in Amharic and English",
        "Mute and unmute audio",
        "Automatic marking of called numbers on purchased tickets",
        "Multiple ticket monitoring during live games",
        "Manual deposit requests",
        "Manual withdrawal requests",
        "User profiles and account information",
        "Personal promo codes",
        "Game rules",
        "Winnings-based player rankings",
        "Language settings",
        "Support functionality"
      ],

      challenges: [
        "Organizing frontend state across multiple application contexts and implementing real-time gameplay interactions while backend development and frontend integration are ongoing."
      ],

      contributions: [
        "Developed the mobile-first frontend using React and Tailwind CSS",
        "Structured application state using dedicated React contexts",
        "Worked on authentication, wallet, UI, and game contexts",
        "Implemented Bingo ticket selection and gameplay interfaces",
        "Worked on Socket.IO real-time gameplay integration while backend development and integration remain in progress",
        "Collaborated with the backend developer during ongoing integration"
      ],

      learnings: [
        "React Context API architecture",
        "Real-time application development with Socket.IO",
        "Mobile-first Telegram Mini App development",
        "Frontend and backend integration",
        "Managing complex application state",
        "Collaborative development and integration"
      ]
    }
  },

  {
    id: "bingo-dashboard",
    title: "Bingo Administration Dashboard",
    classification: "collaborative",
    category: "Admin Dashboard",
    status: "in-progress",
    year: 2026,
    featured: false,

    shortDescription:
      "A centralized administration dashboard for monitoring a Bingo gaming platform, managing financial requests, and controlling promotional campaigns.",

    description:
      "A collaborative admin dashboard designed to provide platform administrators with an overview of gaming activity, financial operations, and promotional campaigns. It includes platform statistics, deposit and withdrawal request management, transaction history, and promotion controls. The dashboard is currently under development, with backend integration planned. Figures shown in the dashboard interface are illustrative sample data, not live platform statistics.",

    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Context API"
    ],

    images: {
      cover: {
        src: "/projectScreenshots/bingo-dashboard/cover.png",
        alt: "Bingo administration dashboard overview",
        caption: "Platform statistics and operational overview"
      },
      gallery: [
        {
          src: "/projectScreenshots/bingo-dashboard/management.png",
          alt: "Bingo finance management interface",
          caption: "Deposit, withdrawal, and transaction management"
        },
        {
          src: "/projectScreenshots/bingo-dashboard/promotion.png",
          alt: "Bingo promotion management interface",
          caption: "Promotional campaigns and promo-code management"
        }
      ]
    },

    links: {
      github: null,
      demo: null
    },

    collaboration: {
      type: "group",
      teamSize: 2,
      role: "Frontend Developer",
      contributors: [
        "nibmangit",
        "minyamirkelemu"
      ]
    },

    caseStudy: {
      problem:
        "Provide administrators with a centralized interface to monitor platform activity, manage financial requests, and control promotional campaigns.",

      solution:
        "Developed a React-based administration dashboard with a structured interface, reusable state management through React Context API, and Tailwind CSS styling. Backend integration is planned with the related Bingo Telegram Mini App.",

      architecture: [
        "React-based admin frontend",
        "Tailwind CSS interface styling",
        "Context-based application state management",
        "Planned integration with the Bingo platform backend"
      ],

      features: [
        "Platform performance overview",
        "Total player statistics",
        "Revenue summary",
        "Pending deposit statistics",
        "Active game statistics",
        "Financial overview",
        "Platform operational status",
        "Recent platform activity",
        "View deposit requests",
        "View withdrawal requests",
        "Approve or reject financial requests",
        "View transaction history",
        "Create promotional campaigns",
        "Create and manage promo codes",
        "Activate and deactivate promotions",
        "View promo-code usage",
        "Monitor promotion statistics"
      ],

      challenges: [
        "Designing an administration interface that organizes platform statistics, financial operations, and promotional management into a clear and maintainable structure while preparing for future backend integration."
      ],

      contributions: [
        "Developed the dashboard frontend using React",
        "Designed the interface using Tailwind CSS",
        "Organized application state using React Context API",
        "Developed the platform overview interface",
        "Implemented finance management interfaces",
        "Developed promotional campaign and promo-code management interfaces",
        "Collaborated with the teammate on the shared Bingo platform"
      ],

      learnings: [
        "Admin dashboard architecture",
        "React Context API state management",
        "Financial management interface design",
        "Promotional campaign management interfaces",
        "Collaborative frontend development",
        "Preparing frontend applications for backend integration"
      ]
    }
  }
];