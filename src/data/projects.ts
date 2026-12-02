import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "foodieexpress",
    title: "FoodieExpress",
    subtitle: "Online Food Ordering System",
    summary:
      "Full-stack food ordering system with JWT auth and a layered Spring Boot backend.",
    image: "/images/projects/foodieexpress.png",
    tech: ["Spring Boot", "MySQL", "React", "TypeScript", "JWT", "REST API"],
    repo: {
      type: "split",
      frontend: "https://github.com/Sadew-Upendra/FoodOrder-Frontend",
      backend: "https://github.com/Sadew-Upendra/FoodOrder-Backend",
    },
    live: { type: "website", url: "https://foodie-express-online.vercel.app" },
    featured: true,
  },
  {
    slug: "reliefgrid",
    title: "ReliefGrid",
    subtitle: "Disaster Relief Coordination Platform",
    summary:
      "Live map disaster relief platform with AI-triaged requests, PostGIS supply matching, and event-driven microservices.",
    image: "/images/projects/reliefgrid.png",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "FastAPI", "Docker", "Microservices"],
    repo: {
      type: "single",
      url: "https://github.com/Sadew-Upendra/ReliefGrid",
    },
    live: { type: "website", url: "https://reliefgrid-portal.vercel.app" },
    featured: true,
    details: {
      fullTech: [
        "Spring Boot 4",
        "Java 21",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL + PostGIS",
        "Apache Kafka",
        "Python / FastAPI",
        "scikit-learn",
        "Docker",
        "Kubernetes",
        "Terraform",
        "AWS (EKS, RDS, MSK)",
        "Prometheus & Grafana",
      ],
      overview:
        "A real-time disaster relief coordination platform built for citizens, volunteers, NGOs, and coordinators to report emergencies, track supplies, and dispatch aid on a unified live map with English, Sinhala, and Tamil support.",
      problem:
        "During floods and landslides, emergency requests scattered across social media lead to duplicated efforts, uncoordinated volunteers, and supply shortages in critical areas while donations pile up elsewhere.",
      approach:
        "Designed a package-by-feature Spring Boot modular monolith paired with a dedicated Python FastAPI AI microservice and a multilingual Next.js PWA frontend. Asynchronous communication via Apache Kafka ensures citizen requests are never blocked even if downstream AI or notification services experience downtime.",
      architecture:
        "Next.js PWA (MapLibre GL, next-intl) communicates over HTTPS/JWT with a Spring Boot 4 API backed by PostgreSQL 17 + PostGIS. Domain events stream through Apache Kafka to a FastAPI ML service (scikit-learn) for triage and forecasting, monitored via Prometheus and Grafana, and provisioned on AWS (EKS, RDS, MSK) using Terraform and Kubernetes.",
      challenges: [
        "Preventing double-booking of volunteer tasks during high-concurrency emergency spikes using safe state transitions and audit logging.",
        "Matching urgent requests with the nearest available supply points holding required items via PostGIS geospatial queries.",
        "Automating free-text urgency classification and resource demand forecasting without adding latency to citizen submissions.",
      ],
    },
  },
  {
    slug: "gearrentpro",
    title: "GearRentPro",
    subtitle: "Equipment Rental Platform",
    summary: "Equipment rental platform handling real-world booking and inventory flows.",
    image: "/images/projects/gearrentpro.png",
    tech: ["Java", "JavaFX", "MySQL", "Layered Architecture", "Desktop App"],
    repo: { type: "single", url: "https://github.com/Sadew-Upendra/GearRent_Pro" },
    live: null,
  },
  {
    slug: "sarasavi-library-ms",
    title: "Sarasavi Library System",
    subtitle: "Library Management System",
    summary:
      "Desktop library system with three-tier architecture, reservation copy-locking, and role-based access.",
    image: "/images/projects/sarasavi.png",
    tech: ["C#", ".NET Framework", "SQL Server"],
    repo: {
      type: "single",
      url: "https://github.com/Sadew-Upendra/Sarasavi_LibraryMS",
    },
    live: null,
  },
  {
    slug: "e-channeling",
    title: "Medi Connect",
    subtitle: "E-channeling Booking System",
    emoji: "🏥",
    summary:
      "Doctor appointment booking system built with an 8-member team — contributed the booking page.",
    image: "/images/projects/medi-connect.png",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
    repo: null,
    live: { type: "website", url: "https://medi-connect-opal-two.vercel.app/" },
  },
  {
    slug: "web-calculator",
    title: "Web Calculator",
    subtitle: "Simple Web-based Calculator",
    summary:
      "Modern, responsive web calculator with smooth animations and clean UI built with vanilla web technologies.",
    image: "/images/projects/web-calculator.png",
    tech: ["HTML", "CSS", "JavaScript"],
    repo: null,
    live: { type: "website", url: "https://simple-calculator-ruddy-six.vercel.app/" },
  },
];

/**
 * FUTURE PROJECT TEMPLATE — copy this shape once a larger project is ready.
 * The `details` object powers /projects/[slug], the full case-study page.
 * Leaving it commented out for now since no current project needs it yet.
 *
 * {
 *   slug: "future-project",
 *   title: "Future Project",
 *   summary: "One-line summary shown on the card.",
 *   image: "/images/projects/future-project.jpg",
 *   tech: ["Next.js", "PostgreSQL"],
 *   repo: { type: "single", url: "https://github.com/..." },
 *   live: { type: "website", url: "https://..." },
 *   details: {
 *     overview: "What the project is and who it's for.",
 *     problem: "The problem it solves.",
 *     approach: "How it was built, key decisions.",
 *     challenges: ["Challenge one and how it was solved", "Challenge two..."],
 *     architecture: "High-level architecture description.",
 *     gallery: ["/images/projects/future-project-1.jpg"],
 *   },
 * }
 */
