export const profile = {
  name: "Le Thi My Chi",
  initials: "MC",
  role: "QA Engineer",
  tagline: "I test with intent — not just to find bugs, but to prevent them.",
  headline:
    "QA Engineer with nearly 2 years of experience in Manual Testing across Web, Mobile (iOS/Android), and Admin applications in CRM, Indoor Navigation, Digital Advertising, and E-commerce domains.",
  bio: [
    "I'm a QA/QC Engineer with nearly 2 years of experience in Manual Testing across Web, Mobile (iOS/Android), and Admin applications in CRM, Indoor Navigation, Digital Advertising, and E-commerce. I'm strong in requirement analysis, defect management, and Agile/Scrum processes.",
    "I cover Functional, API, Database, Integration, and E2E testing, with hands-on experience in SQL, Postman, and Playwright (TypeScript). I also use AI tools and build reusable AI Skills and Agents to optimize QA workflows.",
  ],
  location: "Ho Chi Minh City & Quy Nhon, Vietnam",
  email: "mychi301215@gmail.com",
  phone: "0347790574",
  resumeUrl: "/LeThiMyChi_QA_Engineer_CV.pdf",
  availability: "Open to QA/QC & Software Testing roles",
  social: {
    linkedin: "https://linkedin.com/in/lethimychi15",
    email: "mailto:mychi301215@gmail.com",
  },
  stats: [
    { label: "Test Cases Executed", value: 4800, suffix: "+", decimals: 0 },
    { label: "Defects Reported", value: 95, suffix: "+", decimals: 0 },
    { label: "Projects Tested", value: 6, suffix: "", decimals: 0 },
    { label: "Years in QA", value: 2, suffix: "", decimals: 0 },
  ],
} as const;

export const siteConfig = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.headline,
  url: "https://mychi.vercel.app",
  keywords: [
    "QA Engineer",
    "Software Testing Engineer",
    "QC Engineer",
    "Software Tester",
    "Manual Testing",
    "API Testing",
    "Postman",
    "SQL Validation",
    "Playwright",
    "Quality Assurance Portfolio",
  ],
} as const;
