export type Project = {
  id: string;
  title: string;
  role: string;
  platform: string;
  period: string;
  summary: string;
  scope: string[];
  tech: string[];
  results: { label: string; value: string }[];
  // large = current main work (2-up row); compact = 3-up row
  size: "large" | "compact";
};

export const projects: Project[] = [
  {
    id: "lws-enterprise-platform",
    title: "LWS Portal — Data Center / B2B Customer Lifecycle",
    role: "QA/QC Engineer",
    platform: "Web · Admin",
    period: "Oct 2025 — Present",
    summary:
      "Data Center / B2B Customer Lifecycle platform: customer onboarding, quotes, sales orders, and service renewals, plus online service requests.",
    scope: [
      "Customer onboarding, quotes, sales orders, and service renewals",
      "Online service requests with permission and approval workflows",
      "API and database validation with Postman and PostgreSQL",
    ],
    tech: ["Postman", "PostgreSQL", "GitLab", "Chrome DevTools"],
    results: [{ label: "Test cases", value: "2,000+" }],
    size: "large",
  },
  {
    id: "lwsn-regional-platform",
    title: "LWSn Portal — Facility Network / B2B Sales",
    role: "QA/QC Engineer",
    platform: "Web · Admin",
    period: "Oct 2025 — Present",
    summary:
      "Facility Network / B2B Sales platform: Lead-to-Order with pricing and margin-based approval, delivery, service reporting, renewal/termination, plus customer management.",
    scope: [
      "Lead-to-Order with pricing and margin-based approval",
      "Delivery, service reporting, and renewal/termination",
      "Customer management, API/DB validation, and regression",
    ],
    tech: ["Postman", "PostgreSQL", "GitLab", "Chrome DevTools"],
    results: [{ label: "Test cases", value: "1,500+" }],
    size: "large",
  },
  {
    id: "indoor-navigation",
    title: "Position Tracking — Indoor Navigation",
    role: "QA/QC Engineer",
    platform: "iOS/Android · Web · Admin",
    period: "Oct 2025 — Present",
    summary:
      "Indoor Navigation / Location-Based Services: real-time indoor positioning, floor maps, and wayfinding.",
    scope: [
      "Real-time indoor positioning, floor maps, and wayfinding",
      "Smoke and regression automation with Playwright (TypeScript)",
      "Release validation across TST → STG → UAT → Production",
    ],
    tech: ["Playwright", "TypeScript", "Postman", "PostgreSQL", "GitLab"],
    results: [{ label: "Test cases", value: "700+" }],
    size: "compact",
  },
  {
    id: "santa-pocket",
    title: "Santa Pocket — E-commerce / Order Fulfillment",
    role: "QA/QC Engineer",
    platform: "Web · Mobile",
    period: "Oct 2025 — Present",
    summary:
      "E-commerce / Order Fulfillment & Payment: shipment, goods receiving, order processing, and payment integrations.",
    scope: [
      "Shipment, goods receiving, and order processing",
      "Payment integrations — MoMo, VNPay, PayMe, Payoo",
    ],
    tech: ["Postman", "PostgreSQL", "Chrome DevTools"],
    results: [{ label: "Payment gateways", value: "4" }],
    size: "compact",
  },
  {
    id: "adex",
    title: "Adex — Digital Advertising",
    role: "QC / Tester",
    platform: "Web",
    period: "Mar 2025 — Oct 2025",
    summary:
      "Digital Advertising / Media Sales web platform covering Booking → Campaign → Contract workflows and map-based media placement.",
    scope: [
      "Booking → Campaign → Contract workflows",
      "Google Maps integration — locations, markers, filtering, screen selection",
      "Fix verification, regression, and release validation with BA and Developers",
    ],
    tech: ["Jira", "Google Maps"],
    results: [
      { label: "Test cases", value: "400+" },
      { label: "Defects found", value: "70+" },
    ],
    size: "compact",
  },
  {
    id: "cake-ecommerce",
    title: "E-Commerce Platform for Online Cake Ordering",
    role: "QA Tester",
    platform: "Web",
    period: "Apr 2025 — May 2025",
    summary:
      "Project: analyzed BRD/SRS and tested ordering, checkout, payment, and order management workflows.",
    scope: [
      "Functional, UI/UX, E2E, Compatibility, Performance, and Security testing",
      "Cross-browser testing with BrowserStack; security scanning with OWASP ZAP",
      "Basic automation scripts using Selenium and Appium",
    ],
    tech: ["Selenium", "Appium", "BrowserStack", "OWASP ZAP", "Jira"],
    results: [
      { label: "Test cases", value: "200+" },
      { label: "Defects reported", value: "25+" },
    ],
    size: "compact",
  },
];
