import { WorkExperience } from "@/types";

// ─────────────────────────────────────────────────────────────────────
// Dates use "YYYY-MM". Leave `end` out for a role you still hold.
// Roles and companies are sorted automatically (newest first).
// If this array is empty (`[]`), the Experience section hides itself.
// ─────────────────────────────────────────────────────────────────────
export const experience: WorkExperience[] = [
  {
    id: "freelance",
    company: "Freelance",
    location: "Sri Lanka · Remote",
    roles: [
      {
        id: "freelance-fullstack",
        role: "Full-Stack Developer",
        type: "Freelance",
        start: "2025-06",
        description:
          "Design and build web applications for small businesses, from database design through to deployment.",
        highlights: [
          "Built responsive React front ends backed by Spring Boot and Node.js APIs.",
          "Set up hosting and basic CI so clients can ship updates safely.",
        ],
        skills: ["React", "Spring Boot", "Node.js", "MySQL", "Vercel"],
      },
    ],
  },
  {
    id: "acme-cloud",
    company: "Acme Cloud Labs",
    location: "Colombo, Sri Lanka · Hybrid",
    website: "https://example.com",
    roles: [
      {
        id: "associate-devops",
        role: "Associate DevOps Engineer",
        type: "Full-time",
        start: "2026-03",
        description:
          "Moved from the internship into the platform team, owning deployment pipelines for internal services.",
        highlights: [
          "Maintained GitHub Actions pipelines that build, scan, and publish container images.",
          "Wrote runbooks so on-call engineers could resolve common incidents without escalation.",
        ],
        skills: ["Kubernetes", "Docker", "GitHub Actions", "Terraform", "AWS"],
      },
      {
        id: "devops-intern",
        role: "DevOps Intern",
        type: "Internship",
        start: "2025-09",
        end: "2026-02",
        description:
          "Supported the platform team with monitoring, server provisioning, and documentation.",
        highlights: [
          "Built Prometheus and Grafana dashboards for a set of internal services.",
          "Automated repetitive server setup with Ansible playbooks.",
        ],
        skills: ["Linux", "Bash", "Ansible", "Prometheus", "Grafana"],
      },
    ],
  },
  {
    id: "pixel-studio",
    company: "Pixel & Co. Studio",
    location: "Remote",
    roles: [
      {
        id: "web-developer",
        role: "Web Developer",
        type: "Part-time",
        start: "2024-10",
        end: "2025-05",
        description:
          "Built and maintained marketing sites for the studio's clients alongside university studies.",
        highlights: ["Converted design mockups into accessible, responsive pages."],
        skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
      },
    ],
  },
  {
    id: "open-source-lanka",
    company: "Open Source Lanka",
    location: "Remote",
    roles: [
      {
        id: "contributor",
        role: "Open Source Contributor",
        type: "Volunteer",
        start: "2024-03",
        end: "2024-09",
        description:
          "Contributed fixes and documentation to community-maintained developer tools.",
        skills: ["Git", "TypeScript", "Technical writing"],
      },
    ],
  },
  {
    id: "campus-tech-fest",
    company: "Campus Tech Fest",
    location: "Sri Lanka",
    roles: [
      {
        id: "tech-team",
        role: "Technical Team Volunteer",
        type: "Volunteer",
        start: "2023-11",
        end: "2024-01",
        description:
          "Helped run the registration site and on-the-day technical support for the event.",
        skills: ["Web", "Event support"],
      },
    ],
  },
];

export const hasExperience = experience.some((c) => c.roles.length > 0);