export type ProjectData = {
  slug: string;
  title: string;
  year: string;
  roles: string[];
  description: string;
  bgColor: string;
  accent: string;
  gridRef: string;
  githubUrl: string;
  demoUrl: string;
  caseStudyUrl: string;
  details: {
    problem: string;
    research: string;
    solution: string;
    architecture: string;
    outcome: string;
  };
};

export const PROJECTS: ProjectData[] = [
  {
    slug: "trustlayer-ai",
    title: "TrustLayer AI",
    year: "2025",
    roles: ["AI Architecture", "UI Design"],
    description: "An enterprise intelligence platform verifying legal documents in real-time with fine-tuned LLMs.",
    bgColor: "#EEE7DC",
    accent: "#C1121F",
    gridRef: "GRID-A1-X",
    githubUrl: "#",
    demoUrl: "#",
    caseStudyUrl: "/projects/trustlayer-ai",
    details: {
      problem: "Legal document verification processes were highly manual, leading to a 35% error rate and slow turnaround times for enterprise compliance teams.",
      research: "User interviews revealed that while existing OCR tools extracted text, they failed to understand semantic context or flag conflicting clauses. The gap was contextual intelligence.",
      solution: "Developed a secure intelligence platform that leverages fine-tuned LLMs to cross-reference contracts against a dynamic database of regulatory requirements.",
      architecture: "Next.js frontend, Python/FastAPI backend, PostgreSQL vector database, and custom LoRA models trained on public legal datasets.",
      outcome: "Reduced manual review time by 80% and dropped compliance errors to near-zero in initial pilot testing."
    }
  },
  {
    slug: "talentbridge",
    title: "TalentBridge",
    year: "2024",
    roles: ["Full Stack", "Product Design"],
    description: "Connecting raw engineering talent with global startups seamlessly through an algorithmic matchmaking system.",
    bgColor: "#E5E4DF",
    accent: "#111111",
    gridRef: "GRID-B2-Y",
    githubUrl: "#",
    demoUrl: "#",
    caseStudyUrl: "/projects/talentbridge",
    details: {
      problem: "Startups were flooded with unqualified resumes while brilliant developers outside traditional hubs struggled to get noticed.",
      research: "Analysis of hiring patterns showed that skill-based testing had a 3x higher correlation to successful hires than university pedigree.",
      solution: "Built a double-blind matchmaking platform where talent is evaluated entirely through algorithmic code reviews and automated technical challenges before identity is revealed.",
      architecture: "React Native mobile app, Next.js web portal, Node.js microservices, and a custom Redis-backed matching engine.",
      outcome: "Facilitated over 500 successful placements in the first year, with a 92% retention rate past the 6-month mark."
    }
  },
  {
    slug: "safesurf-ai",
    title: "SafeSurf AI",
    year: "2024",
    roles: ["Machine Learning", "Frontend"],
    description: "A proactive browser extension identifying and neutralizing phishing attacks before they render.",
    bgColor: "#EBEAE5",
    accent: "#575757",
    gridRef: "GRID-C3-Z",
    githubUrl: "#",
    demoUrl: "#",
    caseStudyUrl: "/projects/safesurf-ai",
    details: {
      problem: "Traditional phishing blockers rely on static blocklists, leaving a massive vulnerability window for zero-day social engineering attacks.",
      research: "We discovered that 80% of successful phishing attacks used visually identical UI components hosted on ephemeral domains.",
      solution: "Created an in-browser ML model that analyzes visual rendering patterns, DOM structure anomalies, and zero-day domain heuristics locally.",
      architecture: "TensorFlow.js running inside a manifest v3 Chrome extension, utilizing WebGL for fast localized inference without sending sensitive data to the cloud.",
      outcome: "Achieved a 99.4% detection rate for zero-day phishing attempts with an average inference time under 45ms."
    }
  },
  {
    slug: "blue-carbon-chain",
    title: "Blue Carbon",
    year: "2023",
    roles: ["Blockchain", "UX Research"],
    description: "Tokenizing mangrove restoration efforts to bring transparency to the carbon offset market.",
    bgColor: "#DCE1E3",
    accent: "#1A3A3A",
    gridRef: "GRID-D4-W",
    githubUrl: "#",
    demoUrl: "#",
    caseStudyUrl: "/projects/blue-carbon-chain",
    details: {
      problem: "The voluntary carbon market lacked transparency, making it difficult for corporations to verify that their investments actually funded ecological restoration.",
      research: "Field research with conservationists showed that satellite data combined with local IoT sensors could provide indisputable proof of mangrove growth.",
      solution: "Designed a dApp that tokenizes verified carbon offsets. Each token represents a specific, geo-fenced mangrove cluster, tracked in real-time.",
      architecture: "Solidity smart contracts deployed on Polygon, Next.js frontend, and Chainlink oracles bridging satellite NDVI data.",
      outcome: "Secured $2M in initial offset commitments and provided transparent funding directly to local coastal communities."
    }
  }
];
