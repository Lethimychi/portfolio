import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  ListChecks,
  Bot,
  Plug,
  Code2,
  Wrench,
  Sparkles,
  Users,
} from "lucide-react";

export type SkillCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  // Core strengths (bold on the CV) — rendered first and highlighted so a
  // recruiter can scan them without reading every tag.
  core: string[];
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "manual",
    title: "Manual Testing",
    icon: ClipboardCheck,
    core: ["Test Case Design & Execution", "Defect Management"],
    items: [
      "Requirement Analysis (BRD, SRS, User Stories)",
      "Test Planning",
      "Retesting",
      "Release Validation",
    ],
  },
  {
    id: "test-types",
    title: "Testing Types",
    icon: ListChecks,
    core: ["Functional", "Regression", "Integration", "E2E"],
    items: ["UI/UX", "Smoke", "Sanity", "UAT", "Security", "Cross-browser", "Exploratory"],
  },
  {
    id: "automation",
    title: "Automation Testing",
    icon: Bot,
    core: ["Playwright (TypeScript)"],
    items: ["Selenium WebDriver", "Appium"],
  },
  {
    id: "ai",
    title: "AI-assisted Testing",
    icon: Sparkles,
    core: ["Reusable AI Skills and Agents"],
    items: ["ChatGPT", "Claude", "Codex", "Google Antigravity"],
  },
  {
    id: "api-db",
    title: "API & Database Testing",
    icon: Plug,
    core: ["Postman", "SQL", "PostgreSQL"],
    items: ["Swagger", "REST API", "MySQL", "MongoDB", "DBeaver"],
  },
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    core: ["TypeScript", "JavaScript"],
    items: ["HTML", "CSS", "C#"],
  },
  {
    id: "tools",
    title: "Tools & Process",
    icon: Wrench,
    core: ["Agile/Scrum", "Jira", "GitLab"],
    items: [
      "BrowserStack",
      "Chrome DevTools",
      "OWASP ZAP",
      "Figma",
      "Notion",
      "Excel / Google Sheets",
      "SDLC · STLC",
      "Waterfall",
    ],
  },
  {
    id: "soft",
    title: "Soft Skills",
    icon: Users,
    core: ["Analytical Thinking", "Problem Solving"],
    items: ["Communication", "Attention to Detail", "Proactiveness"],
  },
];
