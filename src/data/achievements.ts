import type { LucideIcon } from "lucide-react";
import { Users2, Globe2, Wrench, ShieldCheck, Repeat, Bug } from "lucide-react";

export type Achievement = {
  id: string;
  title: string;
  description: string;
  year: string;
  icon: LucideIcon;
  metric?: string;
};

export const achievements: Achievement[] = [
  {
    id: "four-domains",
    title: "Tested Across Four Domains",
    description:
      "CRM, Indoor Navigation, Digital Advertising, and E-commerce — across Web, Mobile (iOS/Android), and Admin applications.",
    year: "Mar 2025 — Present",
    icon: Globe2,
  },
  {
    id: "end-to-end-ownership",
    title: "Independent End-to-End Testing",
    description:
      "Independently managed end-to-end testing across Web and Mobile projects at Teanis, with 4,200+ test cases covering Functional, Integration, Regression, E2E, UAT, and Security Testing.",
    year: "Oct 2025 — Present",
    icon: Users2,
  },
  {
    id: "toolchain",
    title: "Testing Across Every Layer",
    description:
      "Postman for API testing, SQL (PostgreSQL) for data consistency and access permissions, and Jira/GitLab for defect tracking — covering UI, API, and database.",
    year: "Mar 2025 — Present",
    icon: Wrench,
  },
  {
    id: "release-validation",
    title: "Release Validation Across Environments",
    description:
      "Managed defect lifecycle, release validation, and regression testing across TST → STG → UAT → Production environments.",
    year: "Oct 2025 — Present",
    icon: ShieldCheck,
  },
  {
    id: "ai-skills",
    title: "Reusable AI Skills and Agents",
    description:
      "Built and maintained AI Skills and Agents for test case generation and repetitive QA workflows, reviewing AI-generated outputs and proposing iterative improvements to accuracy and efficiency.",
    year: "Oct 2025 — Present",
    icon: Repeat,
  },
  {
    id: "defect-finding",
    title: "70+ Defects Found at Adex",
    description:
      "Executed 400+ test cases across Booking → Campaign → Contract workflows and identified 70+ functional/UI defects.",
    year: "Mar 2025 — Oct 2025",
    icon: Bug,
  },
];
