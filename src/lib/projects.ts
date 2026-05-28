import { assets } from "@/lib/assets";

export type ProjectStatus = "shipped" | "prototype" | "research" | "concept";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  type: string;
  problem: string;
  systemIdea: string;
  stack: string[];
  image: string;
  category: string[];
};

export const projects: Project[] = [
  {
    slug: "hospital-digital-system",
    title: "Hospital Digital System",
    status: "prototype",
    type: "web system",
    category: ["web", "prototype"],
    problem: "Local hospital needs credibility, service clarity, and patient contact flow.",
    systemIdea: "Trust-first website with services, doctor profile, appointment/contact modules.",
    stack: ["Next.js", "Tailwind", "contact form", "motion"],
    image: assets.projects.hospitalCover,
  },
  {
    slug: "bir-desktop-assistant",
    title: "B.I.R Desktop Assistant",
    status: "concept",
    type: "AI desktop assistant",
    category: ["ai", "automation", "concept"],
    problem: "PC workflows require too many repeated manual actions.",
    systemIdea: "Local assistant with small orb mode, full command mode, and voice/clap activation concept.",
    stack: ["Python concept", "AI workflow", "UI prototype"],
    image: assets.projects.birCover,
  },
  {
    slug: "rural-smart-irrigation",
    title: "Rural Smart Irrigation",
    status: "research",
    type: "hardware + alert system",
    category: ["automation", "research"],
    problem: "Farmers waste time checking electricity and irrigation status.",
    systemIdea: "GSM/IVR electricity availability alert and remote motor control.",
    stack: ["GSM", "IVR/DTMF", "relay control", "field model"],
    image: assets.projects.irrigationCover,
  },
  {
    slug: "public-transport-payment",
    title: "Public Transport Payment",
    status: "concept",
    type: "mobile payment app",
    category: ["concept"],
    problem: "Passengers and conductors struggle with cash/change for short rides.",
    systemIdea: "Simple mobile fare payment flow for buses and local transport.",
    stack: ["mobile UX", "UPI-like flow", "product concept"],
    image: assets.projects.transportCover,
  },
  {
    slug: "premium-portfolio-system",
    title: "Premium Portfolio System",
    status: "prototype",
    type: "animated portfolio",
    category: ["web", "prototype"],
    problem: "Normal student portfolios look forgettable.",
    systemIdea: "Cinematic personal operating system with project archive and motion design.",
    stack: ["Next.js", "GSAP", "Lenis", "Motion"],
    image: assets.projects.portfolioCover,
  },
  {
    slug: "local-business-website-system",
    title: "Local Business Website System",
    status: "prototype",
    type: "business website",
    category: ["web", "prototype"],
    problem: "Small businesses need trust, service clarity, and lead capture.",
    systemIdea: "Premium local business website with services, gallery, contact, and booking.",
    stack: ["Next.js", "Tailwind", "forms"],
    image: assets.projects.businessCover,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
