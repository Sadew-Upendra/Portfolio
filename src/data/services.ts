import type { ServiceItem } from "../types";

export const services: ServiceItem[] = [
  {
    id: "devops-cloud",
    title: "Cloud Infrastructure & DevOps Automation",
    category: "Cloud & DevOps",
    tagline: "Container orchestration, automated CI/CD, and production observability.",
    description:
      "Designing reproducible cloud environments with Kubernetes orchestration, infrastructure-as-code, automated CI/CD pipelines, and real-time telemetry stacks.",
    deliverables: [
      "Automated CI/CD workflows with GitHub Actions",
      "Multi-stage Docker builds & Kubernetes cluster orchestration",
      "Infrastructure provisioning with Terraform & Linux server hardening",
      "Observability & metrics dashboards with Prometheus and Grafana",
    ],
    skills: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "Linux"],
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Web & API Engineering",
    category: "Full-Stack Web",
    tagline: "Scalable Spring Boot & Node.js backends paired with modern React/Next.js frontends.",
    description:
      "Building end-to-end web platforms with clean layered APIs, responsive dark-mode interfaces, geospatial/relational data modeling, and hardened authentication.",
    deliverables: [
      "RESTful & event-driven APIs with Spring Boot, Node.js, and FastAPI",
      "Responsive React, Next.js & TypeScript interfaces with Tailwind CSS",
      "Relational & NoSQL database architecture (PostgreSQL, MySQL, MongoDB)",
      "Stateless JWT authentication, role-based access & API security",
    ],
    skills: ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "PostgreSQL", "MySQL"],
  },
  {
    id: "ai-software-architecture",
    title: "AI Workflows & Layered Software Architecture",
    category: "AI & Architecture",
    tagline: "Intelligent automation services and maintainable DAO/DTO system design.",
    description:
      "Integrating LLM-powered workflows and Python microservices alongside clean, modular desktop and enterprise applications built on strict separation of concerns.",
    deliverables: [
      "LLM API integration & automated workflows (Gemini API, FastAPI, n8n)",
      "Clean layered architecture (Controller, Service, DAO, DTO, Entity)",
      "Standalone desktop applications in JavaFX & C# .NET",
      "Codebase refactoring, schema optimization & bug resolution",
    ],
    skills: ["Python", "FastAPI", "n8n", "JavaFX", "C#", ".NET", "SQL Server"],
  },
];
