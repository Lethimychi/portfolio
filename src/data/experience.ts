export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: "Full-time" | "Internship" | "Contract";
  logoUrl?: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "teanis",
    company: "Teanis Technology and Solutions Joint Stock Company",
    role: "QA/QC Engineer",
    period: "Oct 2025 — Present",
    location: "Ho Chi Minh City, Vietnam",
    type: "Full-time",
    logoUrl: "/teanis-mark.png",
    summary:
      "Independently managed end-to-end testing across Web and Mobile (iOS/Android) projects: LWS Portal, LWSn Portal, Position Tracking, and Santa Pocket.",
    highlights: [
      "Analyzed business requirements and designed and executed 4,200+ test cases covering Functional, Integration, Regression, E2E, UAT, and Security Testing.",
      "Performed API testing with Postman and database validation with SQL (PostgreSQL) to verify business logic, data consistency, and access permissions.",
      "Developed Playwright automation scripts in TypeScript for Smoke and Regression Testing.",
      "Built and maintained reusable AI Skills and Agents for test case generation and repetitive QA workflows; reviewed AI-generated outputs and proposed iterative improvements.",
      "Managed the defect lifecycle, release validation, and regression testing across TST → STG → UAT → Production environments.",
    ],
    tech: [
      "Playwright",
      "TypeScript",
      "Postman",
      "PostgreSQL (DBeaver)",
      "GitLab",
      "Chrome DevTools",
      "AI Skills & Agents",
    ],
  },
  {
    id: "itbee",
    company: "ITBee Solutions Technology Company Limited",
    role: "QC / Tester",
    period: "Mar 2025 — Oct 2025",
    location: "Ho Chi Minh City, Vietnam",
    type: "Full-time",
    logoUrl: "/itbee-mark.png",
    summary:
      "QC for Adex Digital Advertising — a web platform for Digital Advertising / Media Sales.",
    highlights: [
      "Executed 400+ test cases across Booking → Campaign → Contract workflows, identifying 70+ functional/UI defects.",
      "Tested Google Maps integration — locations, markers, filtering, and screen selection — ensuring accurate campaign/media placement.",
      "Collaborated with BA and Developers to verify fixes and support regression and release validation.",
    ],
    tech: ["Jira", "Google Maps", "Chrome DevTools"],
  },
];
