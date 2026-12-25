// Structured Resume Data — Patel Dhvanil
// Source: User-provided 3-page PDF resume

window.RESUME_DATA = {
  profile: {
    name: "Patel Dhvanil",
    initials: "PD",
    role: "Full Stack Software Engineer",
    specialty: "Backend Specialist",
    tagline: "Node.js | React | PostgreSQL | WebRTC | Real-Time Systems",
    rolesAnimated: [
      "Full Stack Software Engineer",
      "Backend Systems Specialist",
      "Real-Time WebRTC & Socket.IO Architect",
      "DOOH Platform & Cloud Engineer"
    ],
    location: "Gujarat, India",
    phone: "+91 9426580254",
    phoneHref: "tel:+919426580254",
    email: "dhvanil1403@gmail.com",
    emailHref: "mailto:dhvanil1403@gmail.com",
    linkedin: "https://www.linkedin.com/in/patel-dhvanil-1427b6307/",
    linkedinLabel: "linkedin.com/in/patel-dhvanil-1427b6307",
    githubPersonal: "https://github.com/dhvanil1403",
    githubPersonalLabel: "github.com/dhvanil1403",
    githubOrg: "https://github.com/aekads/",
    githubOrgLabel: "github.com/aekads",
    summary:
      "Full Stack Software Engineer and Backend Specialist with 5+ years of experience designing, developing, and deploying scalable web applications and real-time systems. Core expertise in Node.js, Express.js, PostgreSQL, React.js, WebSockets (Socket.IO), and WebRTC. Proven background in building Digital Out-of-Home (DOOH) screen management platforms, real-time monitoring dashboards, video streaming and screen-sharing applications, HRMS platforms, and API-driven backend architectures."
  },

  stats: [
    { value: "5+", label: "Years Experience", detail: "Full Stack & Backend" },
    { value: "7", label: "Key Platforms", detail: "Production Systems" },
    { value: "10+", label: "GitHub Projects", detail: "Personal & Org Repos" },
    { value: "RT", label: "Real-Time Focus", detail: "WebRTC & Socket.IO" }
  ],

  architectureHighlights: [
    {
      code: "DOOH-CMS",
      title: "Screen Sync & Media Scheduling",
      desc: "Centralized content delivery across distributed digital displays with live status tracking."
    },
    {
      code: "RTC-P2P",
      title: "WebRTC & WebSocket Pipelines",
      desc: "Low-latency peer-to-peer screen sharing, video streaming, and bidirectional event streams."
    },
    {
      code: "API-PG",
      title: "Node.js + PostgreSQL Core",
      desc: "RESTful API architectures, Sequelize ORM modeling, and optimized relational queries."
    },
    {
      code: "SEC-OPS",
      title: "RBAC, JWT & Cloud Delivery",
      desc: "Secure auth flows, bcrypt hashing, automated PDF/Excel reports, AWS & Cloudflare."
    }
  ],

  experience: [
    {
      role: "Full Stack Developer",
      company: "AekAds",
      period: "July 2024 – Present",
      location: "Gandhinagar, Gujarat, India",
      current: true,
      highlights: [
        "Architect and develop full-stack web applications, Digital Out-of-Home (DOOH) screen CMS platforms, and real-time monitoring dashboards.",
        "Design and maintain scalable REST APIs, PostgreSQL database schemas, and WebSocket-driven real-time communication services.",
        "Implement role-based access control (RBAC), JWT authentication, and automated reporting workflows (PDF and Excel exports).",
        "Manage cloud deployments and media pipelines across AWS, Cloudflare, Render, and Cloudinary."
      ],
      tags: ["Node.js", "PostgreSQL", "Socket.IO", "DOOH CMS", "AWS", "Cloudflare", "RBAC"]
    },
    {
      role: "Senior Web Developer",
      company: "Faydabazar Tech Pvt. Ltd.",
      period: "July 2022 – June 2024",
      location: "Ahmedabad, Gujarat, India",
      current: false,
      highlights: [
        "Led full-stack web development initiatives, delivering production-grade backend APIs and responsive frontend interfaces.",
        "Designed relational database models using PostgreSQL and Sequelize to support core business workflows.",
        "Implemented secure user authentication, session management, and third-party API integrations."
      ],
      tags: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "REST APIs", "Auth"]
    },
    {
      role: "Junior Web Developer",
      company: "Freelance / Independent",
      period: "March 2021 – June 2022",
      location: "Gandhinagar, Gujarat, India",
      current: false,
      highlights: [
        "Coordinated with a team of five web developers to design scalable database applications for clients and develop data-import workflows for new databases.",
        "Supported end-to-end implementation of e-commerce websites, including wireframing, front-end development (HTML5, CSS3), and user interface design.",
        "Diagnosed and resolved technical issues to enhance website functionality and reliability."
      ],
      tags: ["Databases", "Data Import", "HTML5", "CSS3", "E-Commerce", "UI"]
    }
  ],

  skills: [
    {
      category: "Backend",
      icon: "server",
      accent: "#00e5ff",
      items: ["Node.js", "Express.js", "REST APIs", "JavaScript"]
    },
    {
      category: "Frontend",
      icon: "layout",
      accent: "#6366f1",
      items: ["React.js", "EJS", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"]
    },
    {
      category: "Database",
      icon: "database",
      accent: "#10b981",
      items: ["PostgreSQL", "SQL", "Sequelize", "Database Design"]
    },
    {
      category: "Security",
      icon: "shield",
      accent: "#f59e0b",
      items: ["JWT", "bcrypt", "Authentication", "Role-Based Access Control (RBAC)"]
    },
    {
      category: "Real-Time Technologies",
      icon: "radio",
      accent: "#06b6d4",
      items: ["Socket.IO", "WebSockets", "WebRTC", "Screen Sharing"]
    },
    {
      category: "Cloud & Infrastructure",
      icon: "cloud",
      accent: "#8b5cf6",
      items: ["AWS", "Cloudflare", "Render", "Cloudinary", "Deployment"]
    },
    {
      category: "Tools & Reporting",
      icon: "wrench",
      accent: "#ec4899",
      items: ["Git", "GitHub", "PDF Generation", "Excel Reporting", "Monitoring Dashboards", "API Integration"]
    }
  ],

  additionalExpertise: [
    "API-Driven Backend Architecture",
    "Real-Time Event Systems",
    "Relational Database Modeling & Query Optimization",
    "Automated PDF & Excel Report Generation",
    "Secure Authentication (JWT, bcrypt, RBAC)",
    "Cloud Deployment & Media Management (AWS, Cloudflare, Render, Cloudinary)"
  ],

  projects: [
    {
      id: "aekads-dooh",
      title: "Aek Ads – Digital Out-of-Home (DOOH) Screen CMS",
      shortTitle: "Aek Ads DOOH Screen CMS",
      category: "Real-Time",
      badge: "Flagship",
      accent: "#00e5ff",
      overview:
        "Centralized content management and scheduling system for digital advertising screens.",
      contribution:
        "Designed backend APIs, PostgreSQL schema, screen-sync logic, and admin dashboard workflows.",
      stack: ["Node.js", "Express.js", "React.js", "PostgreSQL", "Sequelize", "Socket.IO", "Cloudinary"],
      impact:
        "Enables remote media scheduling, real-time screen status tracking, and automated content delivery across distributed displays."
    },
    {
      id: "taskflow-pro",
      title: "TaskFlow Pro – Task Management Platform",
      shortTitle: "TaskFlow Pro",
      category: "Full Stack",
      badge: "Workflow",
      accent: "#6366f1",
      overview:
        "Collaborative task and workflow management application for engineering and operations teams.",
      contribution:
        "Built RESTful APIs, role-based access control, and real-time task status updates.",
      stack: ["Node.js", "Express.js", "React.js", "PostgreSQL", "JWT", "Socket.IO"],
      impact:
        "Streamlines task assignment, priority tracking, and team collaboration with instant notifications."
    },
    {
      id: "webrtc-streaming",
      title: "WebRTC Screen Sharing & Video Streaming",
      shortTitle: "WebRTC Screen Sharing",
      category: "Streaming",
      badge: "P2P Live",
      accent: "#10b981",
      overview:
        "Peer-to-peer real-time screen sharing and video communication web application.",
      contribution:
        "Implemented WebRTC signaling server using Socket.IO and browser media stream handling.",
      stack: ["WebRTC", "Socket.IO", "Node.js", "Express.js", "JavaScript", "HTML5/CSS3"],
      impact:
        "Delivers low-latency peer-to-peer screen sharing and live communication without third-party plugins."
    },
    {
      id: "realtime-dashboards",
      title: "Real-Time Monitoring Dashboards",
      shortTitle: "Real-Time Monitoring Dashboards",
      category: "Real-Time",
      badge: "Telemetry",
      accent: "#06b6d4",
      overview:
        "Live operational dashboards for tracking system health, device connectivity, and activity metrics.",
      contribution:
        "Built WebSocket event pipelines, backend aggregation endpoints, and interactive frontend views.",
      stack: ["Node.js", "Socket.IO", "React.js", "PostgreSQL", "REST APIs"],
      impact:
        "Provides immediate visibility into live system states and supports proactive issue resolution."
    },
    {
      id: "route-optimization",
      title: "Route Optimization",
      shortTitle: "Route Optimization",
      category: "Logistics & HRMS",
      badge: "Logistics",
      accent: "#f59e0b",
      overview:
        "Route planning and logistics optimization tool for delivery and field operations.",
      contribution:
        "Developed backend route-processing APIs, database models, and reporting exports.",
      stack: ["Node.js", "Express.js", "PostgreSQL", "JavaScript", "REST APIs"],
      impact:
        "Improves route planning efficiency and operational coordination through structured stop sequencing."
    },
    {
      id: "hrms-attendance",
      title: "HRMS and Attendance Management",
      shortTitle: "HRMS & Attendance",
      category: "Logistics & HRMS",
      badge: "Enterprise",
      accent: "#8b5cf6",
      overview:
        "Human Resource Management System for employee records, attendance tracking, and leave workflows.",
      contribution:
        "Built authentication, RBAC permissions, attendance APIs, and PDF/Excel report generation.",
      stack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "JWT", "bcrypt", "EJS/React.js"],
      impact:
        "Centralizes HR operations and automates attendance reporting for administrative teams."
    },
    {
      id: "aookly-social",
      title: "Aookly – Social Networking Platform",
      shortTitle: "Aookly Social Platform",
      category: "Full Stack",
      badge: "Social",
      accent: "#ec4899",
      overview:
        "Interactive social networking web platform supporting user profiles, feeds, and real-time engagement.",
      contribution:
        "Engineered backend APIs, user authentication, media upload handling, and real-time updates.",
      stack: ["Node.js", "Express.js", "PostgreSQL", "React.js", "Socket.IO", "Cloudinary"],
      impact:
        "Supports scalable user interactions, secure account management, and responsive content feeds."
    }
  ],

  repositories: [
    {
      name: "dhvanil1403/AekAds & AekAdsNew",
      owner: "Personal",
      description: "Core DOOH server and digital screen management application.",
      tech: ["EJS", "Node.js"],
      url: "https://github.com/dhvanil1403"
    },
    {
      name: "dhvanil1403/task-management",
      owner: "Personal",
      description: "Collaborative task and workflow tracking web application.",
      tech: ["EJS", "Node.js"],
      url: "https://github.com/dhvanil1403"
    },
    {
      name: "dhvanil1403/for-hrms",
      owner: "Personal",
      description: "Human Resource Management and employee attendance system.",
      tech: ["JavaScript", "Node.js"],
      url: "https://github.com/dhvanil1403"
    },
    {
      name: "dhvanil1403/Websoket & live-app",
      owner: "Personal",
      description: "Real-time WebSocket server and live communication applications.",
      tech: ["EJS", "JavaScript"],
      url: "https://github.com/dhvanil1403"
    },
    {
      name: "dhvanil1403/aookly-web",
      owner: "Personal",
      description: "Social networking web interface and frontend modules.",
      tech: ["HTML5", "CSS3"],
      url: "https://github.com/dhvanil1403"
    },
    {
      name: "aekads/quickwash-laundry-platform",
      owner: "Organization",
      description: "End-to-end laundry service booking and management platform.",
      tech: ["JavaScript"],
      url: "https://github.com/aekads/"
    },
    {
      name: "aekads/wilyer-dashboard & sales-force",
      owner: "Organization",
      description: "Operational analytics dashboards and sales workflow tools.",
      tech: ["JavaScript", "EJS"],
      url: "https://github.com/aekads/"
    },
    {
      name: "aekads/mux & cloudflare-live-",
      owner: "Organization",
      description: "Video streaming integration and Cloudflare Live broadcasting tools.",
      tech: ["JavaScript", "HTML"],
      url: "https://github.com/aekads/"
    },
    {
      name: "aekads/qr_code & forqr",
      owner: "Organization",
      description: "Dynamic QR code generation utilities and web tools.",
      tech: ["JavaScript", "EJS"],
      url: "https://github.com/aekads/"
    },
    {
      name: "aekads/cricketlineguru & cricketlineguru2",
      owner: "Organization",
      description: "Live cricket score and sports data web applications.",
      tech: ["EJS"],
      url: "https://github.com/aekads/"
    }
  ],

  notes: [
    {
      id: "dooh-screen-sync",
      date: "Architecture Note",
      title: "Keeping distributed DOOH screens in sync with WebSockets",
      summary:
        "How AekAds coordinates media schedules, heartbeats, and live status across remote digital displays.",
      readTime: "3 min read",
      body: [
        "Digital Out-of-Home (DOOH) displays operate on unreliable networks, so polling heavy REST endpoints every few seconds quickly wastes bandwidth and creates stale status views.",
        "Using Socket.IO alongside PostgreSQL-backed schedule records lets each screen maintain a lightweight persistent connection. Schedule updates push instantly to targeted display rooms, while periodic heartbeats update connectivity metrics on the monitoring dashboard.",
        "Separating media storage (Cloudinary / Cloudflare CDN) from the Node.js control plane keeps playback reliable and API latency predictable even as the number of connected screens grows."
      ],
      tags: ["Node.js", "Socket.IO", "PostgreSQL", "Cloudinary", "DOOH"]
    },
    {
      id: "webrtc-signaling",
      date: "Architecture Note",
      title: "Low-latency peer-to-peer screen sharing with WebRTC & Socket.IO",
      summary:
        "Building plugin-free browser screen sharing using a minimal Socket.IO signaling server.",
      readTime: "3 min read",
      body: [
        "Routing live video and screen shares through a central Node.js server creates unnecessary bandwidth cost and latency. WebRTC solves this by streaming directly between browsers after a brief handshake.",
        "In this architecture, Express.js and Socket.IO act strictly as the signaling channel — exchanging SDP offers/answers and ICE candidates between peers while native browser MediaStream APIs capture and render the screen.",
        "Keeping the signaling server stateless and event-driven ensures fast room setup, clean reconnect handling, and minimal server overhead."
      ],
      tags: ["WebRTC", "Socket.IO", "Node.js", "MediaStream API"]
    },
    {
      id: "automated-reporting",
      date: "Architecture Note",
      title: "Automated PDF & Excel reporting in Node.js + PostgreSQL",
      summary:
        "Structuring relational queries, RBAC permissions, and export pipelines for HRMS and ops dashboards.",
      readTime: "2 min read",
      body: [
        "Administrative teams running HRMS and operational dashboards rely on scheduled attendance summaries and exportable audit logs rather than manual spreadsheets.",
        "Every export endpoint is gated by JWT authentication and role-based access control (RBAC) so users only query and download records within their permitted scope.",
        "Aggregating counts and date ranges directly in PostgreSQL before streaming formatted PDF or Excel output keeps Node.js memory usage low and makes exports fast and repeatable."
      ],
      tags: ["PostgreSQL", "Node.js", "RBAC", "JWT", "PDF/Excel"]
    },
    {
      id: "postgres-indexing",
      date: "Architecture Note",
      title: "PostgreSQL indexing & query tuning for operational dashboards",
      summary:
        "Keeping live device metrics, attendance logs, and report aggregations fast as tables grow.",
      readTime: "3 min read",
      body: [
        "Operational dashboards and HRMS systems accumulate time-series rows quickly — heartbeat logs, screen play proofs, and daily attendance entries can slow down unindexed aggregations in weeks.",
        "Adding composite B-tree indexes aligned to real filter patterns (for example, `(entity_id, created_at DESC)`) and pushing date-range grouping into PostgreSQL queries eliminates full-table scans and avoids pulling thousands of raw rows into Node.js memory.",
        "Regularly checking slow queries with `EXPLAIN ANALYZE` and keeping Sequelize associations explicit (selecting only needed columns) keeps dashboard endpoints responsive and predictable."
      ],
      tags: ["PostgreSQL", "SQL", "Sequelize", "Performance"]
    },
    {
      id: "jwt-rbac-design",
      date: "Architecture Note",
      title: "Designing multi-role JWT & RBAC authorization in Node.js",
      summary:
        "Structuring authentication middleware, hashed credentials, and permission checks across Express APIs.",
      readTime: "3 min read",
      body: [
        "Multi-team platforms like DOOH CMS, TaskFlow Pro, and HRMS need strict boundaries between admins, managers, operators, and viewers without duplicating authorization logic in every route handler.",
        "Password hashing uses bcrypt, while signed JWT access tokens carry minimal identity claims verified in a central Express middleware layer. A dedicated permission-check helper then validates the caller's role and resource scope before hitting controllers.",
        "Keeping role definitions explicit and denying by default prevents accidental data exposure as new endpoints and reporting exports are added."
      ],
      tags: ["Node.js", "Express.js", "JWT", "bcrypt", "RBAC"]
    }
  ],

  // Add real verified certificates here after earning them.
  // Example:
  // { title: "Back End Development and APIs", issuer: "freeCodeCamp", date: "2026", url: "https://..." }
  certifications: []
};
