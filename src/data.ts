export type SkillGroup = {
  id: string;
  name: string;
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "security",
    name: "Cybersecurity & risk",
    summary: "Protecting systems, people, and information.",
    skills: [
      "Access controls",
      "Application security",
      "Assessment & authorization",
      "Cyber threat intelligence",
      "Encryption",
      "Governance",
      "Incident response",
      "Intrusion detection & prevention",
      "Mitigation",
      "Network security",
      "Penetration testing",
      "Risk analysis",
      "Risk management",
      "Risk Management Framework",
      "Security controls",
      "Security policies",
      "Threat detection",
    ],
  },
  {
    id: "engineering",
    name: "Software engineering",
    summary: "Building full-stack products and service foundations.",
    skills: [
      "Python",
      ".NET",
      "Rust",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "React.js",
      "Three.js",
      "HTML5",
      "CSS3",
      "SQL",
      "GraphQL",
      "RESTful APIs",
      "JSON",
      "Full-stack development",
      "Backend systems",
      "Distributed systems",
      "Agentic AI",
      "Model Context Protocol",
      "Web applications",
      "Responsive web design",
      "Interactive 3D web experiences",
    ],
  },
  {
    id: "platforms",
    name: "Platforms & tools",
    summary: "Delivery tooling, data platforms, and cloud ecosystems.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "CI/CD",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Redis",
      "Figma",
      "Bootstrap",
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Nessus",
      "OpenVAS",
      "Nmap",
      "Burp Suite",
      "Splunk",
    ],
  },
  {
    id: "compliance",
    name: "Security & compliance",
    summary: "Controls, standards, and operational resilience.",
    skills: [
      "Identity & access management",
      "IDS/IPS",
      "Vulnerability assessment",
      "Security monitoring",
      "NIST standards",
      "ISO 27001",
      "HIPAA",
      "Business continuity",
      "Disaster recovery",
    ],
  },
  {
    id: "delivery",
    name: "Leadership & delivery",
    summary: "Keeping people, priorities, and execution aligned.",
    skills: [
      "Conflict resolution",
      "Decision making",
      "Planning",
      "Project management",
      "Team coordination",
      "Resource allocation",
      "Client relations",
    ],
  },
];

export type Project = {
  number: string;
  title: string;
  domain: string;
  description: string;
  architecture: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    number: "01",
    title: "AI Runtime (AIR)",
    domain: "Agent governance · Windows security",
    description:
      "A Windows-native execution runtime designed to make autonomous agents safer and more controllable. Its approach centers on deny-by-default policy, isolated execution, controlled network egress, secret isolation, and an event-sourced journal for auditability and recovery.",
    architecture: [
      "Policy enforcement",
      "Isolated execution",
      "Controlled egress",
      "Event-sourced journal",
    ],
    stack: ["TypeScript", "Windows", "Policy enforcement", "Isolation", "Audit logging"],
    links: [{ label: "Explore source", href: "https://github.com/dperry713/AIR" }],
  },
  {
    number: "02",
    title: "Cognitive Memory Database",
    domain: "AI systems · Retrieval",
    description:
      "An agent-oriented memory system exploring semantic page construction, tokenizer-aware context allocation, memory-type routing, and progressive recall—so task-relevant knowledge can be retrieved without loading an agent's entire history.",
    architecture: [
      "Memory-type routing",
      "Semantic pages",
      "Token-aware context",
      "Progressive recall",
    ],
    stack: [".NET", "C#", "Semantic retrieval", "Tokenization", "MCP"],
    links: [
      {
        label: "Browse repositories",
        href: "https://github.com/dperry713?tab=repositories",
      },
    ],
  },
  {
    number: "03",
    title: "XRPL Platform",
    domain: "Blockchain infrastructure · Enterprise APIs",
    description:
      "Enterprise middleware and API work for the XRP Ledger, with a .NET service architecture covering typed domain models, ledger-client abstractions, payment workflows, tenant-aware APIs, auditability, and webhook integration.",
    architecture: [
      "Tenant-aware APIs",
      "Typed domain models",
      "Ledger client & payments",
      "Audit & webhooks",
    ],
    stack: [".NET", "C#", "REST APIs", "PostgreSQL", "XRPL"],
    links: [
      {
        label: "Browse repositories",
        href: "https://github.com/dperry713?tab=repositories",
      },
    ],
  },
  {
    number: "04",
    title: "The Advent Piazza",
    domain: "Interactive 3D web experience",
    description:
      "A themed, interactive browser-based 3D experience built with Three.js. It demonstrates user-facing scene controls, state persistence, responsive interaction, and a GitHub-based source and deployment workflow.",
    architecture: ["3D scene", "User controls", "Persistent state", "GitHub deployment"],
    stack: ["Three.js", "JavaScript", "WebGL", "Responsive web"],
    links: [
      { label: "Live experience", href: "https://dperry713.github.io/xmas/dist" },
      { label: "Explore source", href: "https://github.com/dperry713/xmas" },
    ],
  },
  {
    number: "05",
    title: "Web development & security",
    domain: "Full-stack engineering · Application security",
    description:
      "Full-stack application work spanning React interfaces, Python and Node.js services, RESTful APIs, GraphQL, relational data stores, and security-focused coursework and implementation practices.",
    architecture: [
      "React interfaces",
      "Python & Node.js services",
      "REST & GraphQL",
      "Relational data",
    ],
    stack: ["React", "Python", "Node.js", "GraphQL", "Application security"],
    links: [{ label: "Browse GitHub", href: "https://github.com/dperry713" }],
  },
];

export const experience = [
  {
    role: "Project Manager",
    organization: "Keep It Wet",
    location: "Indianapolis, IN",
    start: "May 2020",
    startDate: "2020-05",
    end: "Present",
    points: [
      "Oversee home renovation, property maintenance, and preservation projects from planning through completion.",
      "Coordinate teams and subcontractors to align schedules, work quality, and project requirements.",
      "Manage client communication, budgets, materials, and resource allocation to support customer satisfaction and repeat business.",
      "Resolve day-to-day issues, adjust plans as project conditions change, and balance competing priorities.",
    ],
  },
  {
    role: "Machine Operator",
    organization: "Richardson Molding LLC",
    location: "Columbus, IN",
    start: "July 2019",
    startDate: "2019-07",
    end: "May 2020",
    endDate: "2020-05",
    points: [
      "Operated manufacturing equipment while following production, quality, and workplace safety procedures.",
    ],
  },
  {
    role: "Service Technician",
    organization: "E-Practical Solutions",
    location: "Indianapolis, IN",
    start: "February 2017",
    startDate: "2017-02",
    end: "April 2019",
    endDate: "2019-04",
    points: [
      "Supported technical systems, troubleshooting, and service delivery for customers.",
      "Contributed to software deployment process improvements that reduced downtime by 20%.",
      "Worked with encryption, authentication, and internal IT security requirements.",
    ],
  },
];

export const credentials = [
  {
    institution: "University of Phoenix",
    name: "Bachelor of Science in Cybersecurity",
    detail: "Current student · expected 2029",
  },
  {
    institution: "University of Phoenix",
    name: "Advanced Cybersecurity Certificate",
    detail: "Completed 2025",
  },
  {
    institution: "Coding Temple",
    name: "Software Engineering — Certificate of Completion",
    detail: "Issued January 11, 2025",
  },
  {
    institution: "Coding Temple",
    name: "Backend Specialist · Backend Core · Frontend Core",
    detail: "Backend Specialist Jan 2025 · Core tracks Nov 2024",
  },
];

export const digitalCredentials = [
  {
    provider: "Credly",
    title: "Digital badge",
    description: "Issued credential · Verification hosted by Credly",
    url: "https://www.credly.com/badges/23eb6182-e6be-4d6c-9847-2d539dc3ec65",
  },
  {
    provider: "Credly",
    title: "Digital badge",
    description: "Issued credential · Verification hosted by Credly",
    url: "https://www.credly.com/badges/9baa5949-4f6c-4d21-a0e5-67295094b0a4",
  },
  {
    provider: "Accredible",
    title: "Digital badge",
    description: "Credential image hosted by Accredible",
    url: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/129785460",
    image: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/129785460",
  },
  {
    provider: "Accredible",
    title: "Digital badge",
    description: "Credential image hosted by Accredible",
    url: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/121628732",
    image: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/121628732",
  },
  {
    provider: "Accredible",
    title: "Digital badge",
    description: "Credential image hosted by Accredible",
    url: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/121628731",
    image: "https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/121628731",
  },
  {
    provider: "Accredible",
    title: "Digital certificate",
    description: "Credential image hosted by Accredible",
    url: "https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/129785461",
    image: "https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/129785461",
  },
];
