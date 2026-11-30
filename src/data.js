import { Layers, Rocket, Briefcase, GraduationCap } from "lucide-react";
import { FaReact } from "react-icons/fa";
import {
  SiPhp,
  SiJavascript,
  SiTailwindcss,
  SiLaravel,
  SiCodeigniter,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiFlutter,
  SiNodedotjs,
  SiMysql,
  SiMongodb,
  SiGit,
} from "react-icons/si";

export const stats = [
  { icon: Layers, value: "6", label: "Projects Built" },
  { icon: Rocket, value: "2", label: "Live Products" },
  { icon: Briefcase, value: "4", label: "Internship (months)" },
  { icon: GraduationCap, value: "3.83", label: "GPA (of 4.00)" },
];

export const skills = [
  {
    name: "HTML5",
    description: "Semantic, accessible markup with modern HTML5 features.",
    category: "frontend",
    icon: SiHtml5,
    accent: "#E34F26",
  },
  {
    name: "CSS3",
    description: "Flexbox, grid, and responsive design from scratch.",
    category: "frontend",
    icon: SiCss,
    accent: "#1572B6",
  },
  {
    name: "JavaScript",
    description: "ES6+ features and asynchronous programming.",
    category: "language",
    icon: SiJavascript,
    accent: "#F7DF1E",
  },
  {
    name: "PHP",
    description: "Server-side scripting with OOP and MVC patterns.",
    category: "language",
    icon: SiPhp,
    accent: "#777BB4",
  },
  {
    name: "Bootstrap",
    description: "Rapid UI development with a responsive component set.",
    category: "framework",
    icon: SiBootstrap,
    accent: "#7952B3",
  },
  {
    name: "React",
    description: "Component-based UIs with hooks and state management.",
    category: "framework",
    icon: FaReact,
    accent: "#61DAFB",
  },
  {
    name: "TailwindCSS",
    description: "Utility-first styling with custom design systems.",
    category: "framework",
    icon: SiTailwindcss,
    accent: "#06B6D4",
  },
  {
    name: "Laravel",
    description: "Full-stack development, elegant syntax, MVC architecture.",
    category: "framework",
    icon: SiLaravel,
    accent: "#FF2D20",
  },
  {
    name: "CodeIgniter",
    description: "Lightweight PHP framework for dynamic web apps.",
    category: "framework",
    icon: SiCodeigniter,
    accent: "#EF4223",
  },
  {
    name: "Flutter",
    description: "Cross-platform mobile apps from a single codebase.",
    category: "mobile",
    icon: SiFlutter,
    accent: "#02569B",
  },
  {
    name: "Node.js",
    description: "REST APIs and server-side JavaScript.",
    category: "backend",
    icon: SiNodedotjs,
    accent: "#5FA04E",
  },
  {
    name: "MySQL",
    description: "Relational schema design and queries.",
    category: "database",
    icon: SiMysql,
    accent: "#4479A1",
  },
  {
    name: "MongoDB",
    description: "Document databases for flexible data models.",
    category: "database",
    icon: SiMongodb,
    accent: "#47A248",
  },
  {
    name: "Git",
    description: "Version control and collaborative workflows.",
    category: "tools",
    icon: SiGit,
    accent: "#F05032",
  },
];

// status: "live" shows a Visit link; "completed" is a finished project (no Visit link).
// Use github: "#" (or leave it out) until a public repo exists — the Code button is hidden then.
export const projects = [
  {
    title: "SmartMomss V2",
    description:
      "Second iteration of the SmartMomss maternal health platform, rebuilt with an AI-powered layer that analyzes user health data to surface personalized insights.",
    tech: ["React", "Laravel", "MySQL"],
    image: "./smartmomss-v2.webp",
    link: "https://smartmoms.id/",
    github: "#",
    status: "live",
  },
  {
    title: "SmartMoms Mobile",
    description:
      "Flutter companion app for postpartum (nifas) mothers: vitals and sleep tracking, daily mood check-ins, an AI health chat with risk analysis, health education, and EPDS-based questionnaires.",
    tech: ["Flutter"],
    images: [
      "./smartmoms-app-01.webp",
      "./smartmoms-app-05.webp",
      "./smartmoms-app-07.webp",
      "./smartmoms-app-08.webp",
      "./smartmoms-app-10.webp",
      "./smartmoms-app-12.webp",
      "./smartmoms-app-13.webp",
      "./smartmoms-app-17.webp",
      "./smartmoms-app-18.webp",
    ],
    link: "#",
    github: "#",
    status: "live",
  },
  {
    // TODO: confirm tech stack and describe what the app does / your role.
    title: "ParentTrack",
    description:
      "Mobile app built around the idea of “Membangun langkah, membangun tanggung jawab” — building steps, building responsibility.",
    tech: ["Android"],
    image: "./parenttrack.webp",
    imageFit: "contain",
    link: "#",
    github: "#",
    status: "completed",
  },
  {
    title: "SmartVillage",
    description:
      "Village profile site providing official information, public services, and digital transparency for Desa Sokop.",
    tech: ["Laravel", "TailwindCSS", "MySQL"],
    image: "./smartvillage.webp",
    link: "https://desasokop.com/",
    github: "#",
    status: "completed",
  },
  {
    title: "SmartMomss",
    description:
      "Maternal health platform promoting the SmartMomss app, with an integrated admin dashboard.",
    tech: ["Laravel", "TailwindCSS", "MySQL"],
    image: "./smartmomss.webp",
    link: "https://smartmomss.com/",
    github: "#",
    status: "completed",
  },
  {
    title: "Bakatku",
    description:
      "Talent discovery platform helping users explore their natural abilities through interactive assessments.",
    tech: ["React", "Node.js", "MongoDB", "TailwindCSS"],
    image: "./bakatku.webp",
    link: "#",
    github: "#",
    status: "completed",
  },
];

export const experiences = [
  {
    role: "IT Intern — Daskrimti Division",
    company: "Kejaksaan Tinggi Riau (Riau High Prosecutor's Office)",
    duration: "Sep 2025 – Dec 2025",
    description:
      "Helped manage and maintain the division's servers, worked across networking and web infrastructure, and wrote documentation for its systems and activities.",
  },
  {
    role: "Cleaning Staff",
    company: "One Street Food, Pekanbaru",
    duration: "Oct 2022 – Apr 2023",
    description:
      "Kept the work area clean and organized while collaborating closely with the team. Built strong discipline, responsibility, and consistency in a fast-paced environment.",
  },
];

export const education = [
  {
    degree: "S1 Informatics Engineering (Teknik Informatika)",
    school: "Universitas Abdurrab",
    duration: "2022 – 2026",
    detail: "GPA 3.83 / 4.00",
  },
  {
    degree: "Software Engineering (Rekayasa Perangkat Lunak)",
    school: "Vocational High School (SMK)",
    duration: "2019 – 2022",
    detail: "",
  },
];

// Back side of the flip card in the About section.
// Rows are shown only when `value` is filled in; add, edit, or remove rows freely.
export const profileCard = {
  facts: [
    { label: "Age", value: "22 years old" },
    { label: "Based in", value: "Medan, Indonesia" },
    { label: "Education", value: "S1 Informatics, Univ. Abdurrab" },
    { label: "Focus", value: "Web & Android apps" },
    { label: "Status", value: "Open to full-time roles" },
  ],
};
