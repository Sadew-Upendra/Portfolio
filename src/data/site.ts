import { SocialLink } from "@/types";

export const siteConfig = {
  name: "Sadew Upendra",
  siteUrl: "https://sadewupendra.vercel.app",
  tagline:
    "CS undergraduate crafting resilient full-stack architectures — bridging Spring Boot, React, and intelligent systems.",
  // Typing hero titles — edit freely, order matters.
  roles: [
    "Computer Science Undergraduate",
    "Full-Stack Developer",
    "Cybersecurity Enthusiast",
    "Backend Developer",
    "Tech Enthusiast & Lifelong Learner",
    "AI & DevOps Explorer",
  ],

  cvUrl: "https://drive.google.com/uc?export=download&id=1yd7r-5ygxz9j2h0mYtMkTaBObhTkYCmm",
  githubUsername: "Sadew-Upendra",
  aboutImage: "/images/profile/profile.png",
  heroAudio: "/audio/ambient.mp3",
};

export const socialLinks: SocialLink[] = [
  { label: "sadewupendra@gmail.com", href: "mailto:sadewupendra@gmail.com", icon: "email" },
  { label: "+94 71 986 9879", href: "tel:+94719869879", icon: "phone" },
  { label: "github.com/Sadew-Upendra", href: "https://github.com/Sadew-Upendra", icon: "github" },
  { label: "linkedin.com/in/sadew-upendra", href: "https://linkedin.com/in/sadew-upendra", icon: "linkedin" },
];

export const contactDetails = {
  email: "sadewupendra@gmail.com",
  phone: "+94 71 986 9879",
  address: "Sri Lanka",
};

export const footerQuote = {
  text: "Simplicity is prerequisite for reliability.",
  author: "Edsger Dijkstra",
};