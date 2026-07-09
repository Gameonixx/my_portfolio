export type ProjectData = {
  slug: string;
  title: string;
  tagline?: string;
  year: string;
  roles: string[];
  description: string;
  bgColor: string;
  accent: string;
  gridRef: string;
  githubUrl: string;
  demoUrl: string;
  techDocUrl?: string;
  architecturePdfUrl?: string;
  presentationUrl?: string;
  caseStudyUrl: string;
  heroImage?: string;
  homeHeroImage?: string;
  architectureImage?: string;
  details: {
    problem: string;
    research: string;
    solution: string;
    architecture: string;
    outcome: string;
  };
  timeline?: { title: string; date?: string; description: string }[];
  designDecisions?: { title: string; decision: string; reason: string }[];
  features?: { title: string; description: string }[];
  challenges?: { title: string; description: string }[];
  results?: { metric: string; value: string }[];
  techStack?: string[];
  lessonsLearned?: { title: string; description: string }[];
  gallery?: {
    src: string;
    alt: string;
    caption?: string;
    type?: "image" | "video";
    colSpan?: 1 | 2;
  }[];
};

export const PROJECTS: ProjectData[] = [
  {
    slug: "trustlayer-ai",
    title: "TrustLayer AI",
    tagline: "AI Trust Infrastructure",
    year: "2025",
    roles: [
      "Full Stack Development",
      "AI Engineering",
      "System Design",
      "Product Design"
    ],
    description:
      "An AI-powered document verification platform that combines OCR, metadata intelligence, claim analysis, and LLM reasoning to generate transparent Trust Scores for enterprise documents.",
    bgColor: "#EEE7DC",
    accent: "#C1121F",
    gridRef: "GRID-A1-X",
    githubUrl: "https://github.com/Gameonixx",
    demoUrl: "https://github.com/Gameonixx",
    techDocUrl: "",
    architecturePdfUrl: "",
    presentationUrl: "",
    caseStudyUrl: "/projects/trustlayer-ai",
    heroImage: "/images/projects/trustlayer/hero.png",
    homeHeroImage: "/images/projects/trustlayer/hero-home.png",
    architectureImage: "/images/projects/trustlayer/workflow.png",
    details: {
      problem: "Generative AI has dramatically reduced the cost of producing convincing fake resumes, forged certificates and manipulated PDF documents.\n\nTraditional verification workflows still depend heavily on manual review, making recruitment, admissions and compliance both slow and vulnerable to fraud.\n\nMost existing OCR systems successfully extract text, but they cannot determine whether the document itself should be trusted.\n\nTrustLayer AI was built to become the missing trust layer between uploaded documents and human decision-making.",
      research: "Early experimentation revealed that no individual verification technique was sufficiently reliable.\n\nOCR accurately extracted text but ignored metadata.\n\nMetadata revealed hidden information but not semantic inconsistencies.\n\nLarge Language Models understood context but occasionally hallucinated.\n\nThis research led to a hybrid verification pipeline where multiple independent verification engines collaborate before producing a final confidence score.\n\nEvery module contributes evidence rather than making the final decision alone.",
      solution: "TrustLayer AI transforms document verification into a multi-stage intelligence pipeline.\n\nEvery uploaded document passes through document parsing, OCR, metadata extraction, content analysis, claim verification and AI reasoning before generating a transparent Trust Score.\n\nInstead of replacing human judgement, the platform augments it by presenting explainable evidence collected from multiple verification engines.\n\nThe final result is a verification workflow that is significantly more trustworthy than relying on either manual inspection or a standalone AI model.",
      architecture: "User Upload\n\n↓\n\nExpress API\n\n↓\n\nPDF Parser\n\n↓\n\nOCR Engine\n\n↓\n\nMetadata Engine\n\n↓\n\nContent Analyzer\n\n↓\n\nClaim Verification\n\n↓\n\nOpenAI Reasoning\n\n↓\n\nConfidence Engine\n\n↓\n\nTrust Score",
      outcome: "Built a modular verification platform capable of analysing uploaded PDF documents through multiple verification engines. The project established the architectural foundation for enterprise document verification while demonstrating how deterministic analysis and AI reasoning can be combined into a trustworthy workflow."
    },
    timeline: [
      {
        title: "Research & Problem Discovery",
        date: "Phase 01",
        description: "Studied the growing problem of AI-generated resumes, forged certificates and manipulated PDF documents. Analysed existing verification workflows and identified the shortcomings of OCR-only solutions."
      },
      {
        title: "Architecture Design",
        date: "Phase 02",
        description: "Designed a modular verification pipeline where independent engines perform PDF parsing, OCR, metadata extraction, content analysis and AI reasoning before producing a final Trust Score."
      },
      {
        title: "Core Platform Development",
        date: "Phase 03",
        description: "Developed the React frontend, Express backend and backend verification services while keeping each verification module independent and reusable."
      },
      {
        title: "AI Integration",
        date: "Phase 04",
        description: "Integrated OpenAI reasoning into the verification pipeline to complement deterministic verification rather than replace it."
      },
      {
        title: "Testing & Refinement",
        date: "Phase 05",
        description: "Validated the verification workflow using multiple document formats, improved parser stability and refined confidence scoring across the complete pipeline."
      }
    ],
    features: [
      {
        title: "Document Verification",
        description: "Verifies uploaded PDF documents through a multi-stage analysis pipeline instead of relying on a single AI model."
      },
      {
        title: "OCR Extraction",
        description: "Extracts textual information from scanned documents while preserving document structure for downstream analysis."
      },
      {
        title: "Metadata Intelligence",
        description: "Examines hidden document metadata including creation history, author information and modification patterns."
      },
      {
        title: "Claim Analysis",
        description: "Identifies important factual statements inside the document and evaluates their internal consistency using AI-assisted reasoning."
      },
      {
        title: "AI Content Detection",
        description: "Analyses linguistic and contextual patterns to estimate the likelihood of AI-generated content."
      },
      {
        title: "Trust Score",
        description: "Combines evidence from every verification engine into a single interpretable confidence score supported by explainable reasoning."
      }
    ],
    challenges: [
      {
        title: "Supporting Multiple Document Formats",
        description: "Every uploaded document followed a different layout and structure. The verification pipeline had to normalize different PDF formats before any intelligent analysis could begin."
      },
      {
        title: "Balancing AI with Deterministic Logic",
        description: "Large Language Models provide excellent contextual reasoning but can hallucinate. The platform combines deterministic verification modules with AI reasoning to improve reliability and explainability."
      },
      {
        title: "Maintaining Modular Architecture",
        description: "Each verification engine was designed as an independent module so future improvements could be introduced without affecting the complete verification pipeline."
      },
      {
        title: "Performance vs Accuracy",
        description: "The challenge was to provide meaningful document analysis while keeping processing time low enough to maintain a smooth user experience."
      }
    ],
    designDecisions: [
      {
        title: "Hybrid Verification Pipeline",
        decision: "Combined deterministic verification engines with LLM reasoning instead of relying on AI alone.",
        reason: "Independent verification modules improve explainability, reduce hallucinations and produce more trustworthy results."
      },
      {
        title: "Modular Service Architecture",
        decision: "Separated parsing, OCR, metadata analysis, content analysis and claim verification into independent backend services.",
        reason: "Each module can evolve independently without affecting the complete verification workflow."
      },
      {
        title: "Confidence Scoring",
        decision: "Every verification engine contributes to the final Trust Score rather than making isolated decisions.",
        reason: "Aggregating multiple signals produces a far more reliable assessment than any individual model."
      },
      {
        title: "Human-Centered AI",
        decision: "The platform assists human reviewers instead of replacing them.",
        reason: "Providing transparent evidence builds significantly more trust than black-box AI predictions."
      }
    ],
    results: [
      {
        metric: "Verification Pipeline",
        value: "6 Independent Engines"
      },
      {
        metric: "Architecture",
        value: "Fully Modular"
      },
      {
        metric: "Document Analysis",
        value: "Hybrid AI Workflow"
      },
      {
        metric: "Processing",
        value: "Multi-stage Verification"
      }
    ],
    lessonsLearned: [
      {
        title: "Trust Cannot Be Predicted By A Single Model",
        description: "Reliable verification requires combining multiple independent sources of evidence instead of relying solely on generative AI."
      },
      {
        title: "Explainability Builds Confidence",
        description: "Users trust systems that clearly explain how decisions are made rather than presenting opaque AI outputs."
      },
      {
        title: "Modularity Accelerates Innovation",
        description: "Designing independent verification modules made debugging, testing and future feature expansion significantly easier."
      },
      {
        title: "AI Should Augment Human Decisions",
        description: "The strongest AI systems assist human judgement by providing evidence instead of replacing critical decision-making."
      }
    ],
    techStack: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "OpenAI API",
      "OCR",
      "PDF Parsing",
      "REST API",
      "SQLite"
    ],
    gallery: [
      {
        src: "/images/projects/trustlayer/workflow.png",
        alt: "TrustLayer AI Homepage",
        caption: "Editorial landing page introducing the AI trust infrastructure.",
        colSpan: 2
      },
      {
        src: "/images/projects/trustlayer/features.png",
        alt: "Document Upload",
        caption: "Secure document upload interface supporting PDF verification."
      },
      {
        src: "/images/projects/trustlayer/upload.png",
        alt: "Trust Score Dashboard",
        caption: "Confidence score generated after combining all verification engines."
      },
      {
        src: "/images/projects/trustlayer/analysis.png",
        alt: "Metadata Analysis",
        caption: "Hidden document metadata extracted and analysed before AI reasoning."
      },
      {
        src: "/images/projects/trustlayer/report-overview.png",
        alt: "OCR Output",
        caption: "OCR pipeline extracting structured textual information from uploaded documents."
      },
      {
        src: "/images/projects/trustlayer/report-details.png",
        alt: "Verification Pipeline",
        caption: "Visual representation of the complete TrustLayer AI architecture.",
        colSpan: 2
      },
      {
        src: "/images/projects/trustlayer/timeline.png",
        alt: "Claim Verification",
        caption: "AI-assisted verification of factual claims extracted from documents."
      },
      {
        src: "/images/projects/trustlayer/dashboard.png",
        alt: "Final Report",
        caption: "Comprehensive verification report presented to the end user."
      }
    ]
  },
  {
    slug: "talentbridge",
    title: "TalentBridge",
    tagline: "Placement Management Platform",
    year: "2024",
    roles: [
      "Full Stack Development",
      "System Design",
      "UI/UX Design",
      "Database Design"
    ],
    description: "An end-to-end placement management platform that streamlines campus recruitment by connecting students, recruiters, and placement administrators through one unified system.",
    bgColor: "#E5E4DF",
    accent: "#111111",
    gridRef: "GRID-B2-Y",
    githubUrl: "https://github.com/Gameonixx/TalentBridge",
    demoUrl: "https://talent-bridge-kappa.vercel.app/login",
    architecturePdfUrl: "",
    caseStudyUrl: "/projects/talentbridge",
    heroImage: "/images/projects/talentbridge/hero.png",
    homeHeroImage: "/images/projects/talentbridge/hero-home.png",
    details: {
      problem: "Most colleges still manage placements through spreadsheets, WhatsApp groups and scattered Google Forms. Students frequently miss opportunities, recruiters struggle to filter candidates, and placement cells spend significant time managing repetitive administrative work. There was no centralized platform capable of handling the complete recruitment lifecycle.",
      research: "Interviews with students and placement coordinators revealed three major bottlenecks: fragmented communication, poor visibility into recruitment progress, and manual candidate shortlisting. Existing ERP systems solved administration but lacked a modern student-first recruitment workflow.",
      solution: "TalentBridge centralizes the complete placement workflow into a single platform. Students maintain dynamic profiles, recruiters publish job openings, and placement administrators monitor the recruitment pipeline through real-time dashboards, automated eligibility filtering and analytics.",
      architecture: "Student Portal\n\n↓\n\nAuthentication\n\n↓\n\nExpress API\n\n↓\n\nMongoDB Database\n\n↓\n\nPlacement Engine\n\n↓\n\nEligibility Filter\n\n↓\n\nRecruiter Dashboard\n\n↓\n\nAnalytics Engine\n\n↓\n\nAdmin Dashboard",
      outcome: "Developed a scalable placement management platform capable of handling student registrations, company drives, eligibility verification and recruiter workflows while significantly reducing manual administrative effort."
    },
    timeline: [
      {
        title: "Requirement Analysis",
        date: "Phase 01",
        description: "Studied existing placement workflows and identified pain points experienced by students, recruiters and placement administrators."
      },
      {
        title: "System Design",
        date: "Phase 02",
        description: "Designed a modular architecture separating student, recruiter and admin responsibilities while keeping authentication centralized."
      },
      {
        title: "Backend Development",
        date: "Phase 03",
        description: "Built REST APIs, authentication, role-based authorization, MongoDB schemas and recruitment workflow management."
      },
      {
        title: "Frontend Development",
        date: "Phase 04",
        description: "Developed responsive dashboards for students, recruiters and administrators using React and Tailwind CSS."
      },
      {
        title: "Testing & Deployment",
        date: "Phase 05",
        description: "Validated placement workflows, optimized dashboard performance and prepared the platform for production deployment."
      }
    ],
    features: [
      {
        title: "Student Dashboard",
        description: "Students manage profiles, resumes, skills and placement applications from a centralized dashboard."
      },
      {
        title: "Recruiter Portal",
        description: "Companies create hiring drives, review applications and shortlist eligible candidates."
      },
      {
        title: "Placement Dashboard",
        description: "Administrators monitor placement statistics, recruitment drives and student progress in real time."
      },
      {
        title: "Eligibility Engine",
        description: "Automatically filters students using configurable CGPA, branch and skill requirements."
      },
      {
        title: "Resume Management",
        description: "Students upload and maintain resumes that recruiters can review directly."
      },
      {
        title: "Analytics",
        description: "Provides placement statistics, hiring trends and dashboard insights for administrators."
      }
    ],
    challenges: [
      {
        title: "Role-Based Access Control",
        description: "Each user type required completely different permissions while sharing the same authentication system."
      },
      {
        title: "Placement Workflow",
        description: "Designing an end-to-end recruitment pipeline that remained flexible for different companies was a major architectural challenge."
      },
      {
        title: "Scalable Database Design",
        description: "The platform required relationships between students, recruiters, applications and companies without creating redundant data."
      },
      {
        title: "Dashboard Performance",
        description: "Optimized queries and frontend rendering to keep large datasets responsive."
      }
    ],
    results: [
      {
        metric: "User Roles",
        value: "3 Independent Dashboards"
      },
      {
        metric: "Automation",
        value: "Placement Workflow Centralized"
      },
      {
        metric: "Authentication",
        value: "Role-Based Access Control"
      },
      {
        metric: "Architecture",
        value: "Full Stack MERN Platform"
      }
    ],
    designDecisions: [
      {
        title: "Role Separation",
        decision: "Separate dashboards for Students, Recruiters and Placement Cell.",
        reason: "Improves usability while simplifying permissions."
      },
      {
        title: "Central Authentication",
        decision: "Single authentication service with role-based authorization.",
        reason: "Maintains security while reducing duplicate logic."
      },
      {
        title: "Modular Backend",
        decision: "Independent services for users, placements and analytics.",
        reason: "Improves scalability and maintainability."
      },
      {
        title: "Responsive Dashboard",
        decision: "Mobile-first responsive interface.",
        reason: "Students frequently access placement updates from mobile devices."
      }
    ],
    techStack: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Authentication",
      "Tailwind CSS",
      "REST API"
    ],
    lessonsLearned: [
      {
        title: "Design Around Users",
        description: "Understanding placement workflows before writing code produced a significantly better product."
      },
      {
        title: "Modular Architecture",
        description: "Separating backend services simplified future feature additions."
      },
      {
        title: "Role-Based Systems",
        description: "Authorization becomes increasingly important as applications grow."
      },
      {
        title: "Scalable UI",
        description: "Designing reusable dashboard components reduced development time."
      }
    ],
    gallery: [
      {
        src: "/images/projects/talentbridge/student-dashboard.png",
        alt: "Student Dashboard",
        caption: "Student Dashboard",
        colSpan: 2
      },
      {
        src: "/images/projects/talentbridge/student-profile.png",
        alt: "Student Profile",
        caption: "Student Profile"
      },
      {
        src: "/images/projects/talentbridge/joblistings.png",
        alt: "Job Listings",
        caption: "Job Listings"
      },
      {
        src: "/images/projects/talentbridge/resume-upload.png",
        alt: "Resume Upload",
        caption: "Resume Management",
        colSpan: 2
      },
      {
        src: "/images/projects/talentbridge/recruiter-dashboard.png",
        alt: "Recruiter Dashboard",
        caption: "Recruiter Portal",
        colSpan: 2
      },
      {
        src: "/images/projects/talentbridge/applicant-tracking.png",
        alt: "Applicant Tracking",
        caption: "Applicant Tracking"
      },
      {
        src: "/images/projects/talentbridge/ai-interview-questions.png",
        alt: "AI Interview Assistant",
        caption: "AI Interview Assistant"
      },
      {
        src: "/images/projects/talentbridge/admin-dashboard.png",
        alt: "Placement Admin Dashboard",
        caption: "Admin Dashboard",
        colSpan: 2
      },
      {
        src: "/images/projects/talentbridge/analytics.png",
        alt: "Analytics / Reports",
        caption: "Placement Analytics",
        colSpan: 2
      }
    ]
  },
  {
    slug: "safesurf-ai",
    title: "SafeSurf AI",
    tagline: "AI-Powered Browser Security",
    year: "2024",
    roles: [
      "Machine Learning",
      "Full Stack Development",
      "Cybersecurity",
      "UI/UX Design"
    ],
    description: "An AI-powered browser security platform that detects phishing websites, fake login pages, and malicious URLs in real time using machine learning and intelligent risk analysis.",
    bgColor: "#EBEAE5",
    accent: "#575757",
    gridRef: "GRID-C3-Z",
    githubUrl: "https://github.com/Gameonixx/Safe-Surf-AI-",
    demoUrl: "https://safe-surf-ai-abyf.vercel.app",
    architecturePdfUrl: "",
    caseStudyUrl: "/projects/safesurf-ai",
    heroImage: "/images/projects/safesurf/hero.png",
    homeHeroImage: "/images/projects/safesurf/hero-home.png",
    details: {
      problem: "Modern phishing attacks evolve faster than traditional blacklist-based security systems. Users often encounter fake login pages, cloned banking websites and malicious URLs that appear legitimate, resulting in credential theft and financial fraud. Existing browser protection reacts too late and rarely explains why a website is dangerous.",
      research: "Research into recent phishing campaigns revealed that attackers frequently generate disposable domains and visually clone trusted websites within minutes. Static rule-based detection struggled against these rapidly changing threats. This highlighted the need for a behavioral AI system capable of evaluating websites in real time.",
      solution: "SafeSurf AI analyzes websites through multiple intelligent verification layers including URL reputation, domain characteristics, SSL validation, webpage structure, visual similarity and machine learning risk prediction. Instead of simply blocking pages, it provides users with transparent explanations behind every security decision.",
      architecture: "Browser Extension\n\n↓\n\nURL Scanner\n\n↓\n\nDomain Analysis\n\n↓\n\nSSL Verification\n\n↓\n\nPage Structure Analysis\n\n↓\n\nMachine Learning Model\n\n↓\n\nRisk Engine\n\n↓\n\nThreat Classification\n\n↓\n\nUser Warning Interface",
      outcome: "Developed an intelligent browser security platform capable of detecting suspicious websites before users submit sensitive information. The modular architecture allows additional security engines to be integrated without redesigning the complete system."
    },
    timeline: [
      {
        title: "Threat Research",
        date: "Phase 01",
        description: "Studied modern phishing attacks, fake domains and browser security limitations."
      },
      {
        title: "Detection Strategy",
        date: "Phase 02",
        description: "Designed a hybrid verification pipeline combining traditional security checks with AI-based risk prediction."
      },
      {
        title: "Core Development",
        date: "Phase 03",
        description: "Built the browser extension, backend APIs and threat analysis engine."
      },
      {
        title: "Machine Learning Integration",
        date: "Phase 04",
        description: "Integrated AI models to evaluate suspicious URLs and webpage characteristics."
      },
      {
        title: "Testing & Optimization",
        date: "Phase 05",
        description: "Validated the detection pipeline using multiple phishing datasets and optimized inference speed."
      }
    ],
    features: [
      {
        title: "URL Risk Analysis",
        description: "Analyzes suspicious URLs using multiple security signals before allowing user interaction."
      },
      {
        title: "Phishing Detection",
        description: "Detects cloned login pages and deceptive websites using AI-assisted analysis."
      },
      {
        title: "Domain Intelligence",
        description: "Examines domain age, SSL certificates, DNS information and suspicious registration patterns."
      },
      {
        title: "Visual Similarity Detection",
        description: "Identifies websites attempting to imitate trusted brands through structural and visual analysis."
      },
      {
        title: "Real-Time Alerts",
        description: "Warns users immediately before sensitive credentials are submitted."
      },
      {
        title: "Explainable Security",
        description: "Displays the reasons behind every threat classification instead of simply blocking websites."
      }
    ],
    challenges: [
      {
        title: "Zero-Day Threats",
        description: "New phishing websites appear continuously, making blacklist-only approaches ineffective."
      },
      {
        title: "Detection Accuracy",
        description: "Balancing false positives with accurate threat detection required combining multiple verification methods."
      },
      {
        title: "Real-Time Performance",
        description: "Website analysis needed to complete within milliseconds without affecting browsing speed."
      },
      {
        title: "User Trust",
        description: "Security warnings had to explain risks clearly to encourage users to make informed decisions."
      }
    ],
    results: [
      {
        metric: "Threat Detection",
        value: "Real-Time Analysis"
      },
      {
        metric: "Security Layers",
        value: "6 Independent Verification Engines"
      },
      {
        metric: "Platform",
        value: "Browser Extension + AI Backend"
      },
      {
        metric: "Architecture",
        value: "Modular Cybersecurity Pipeline"
      }
    ],
    designDecisions: [
      {
        title: "Hybrid Detection",
        decision: "Combine AI predictions with deterministic security rules.",
        reason: "Improves accuracy while reducing false positives."
      },
      {
        title: "Local First Analysis",
        decision: "Perform lightweight checks inside the browser before cloud verification.",
        reason: "Improves privacy and reduces latency."
      },
      {
        title: "Modular Security Engines",
        decision: "Separate URL analysis, SSL validation and AI prediction into independent modules.",
        reason: "Makes future upgrades easier."
      },
      {
        title: "Explainable Warnings",
        decision: "Display the reason behind every detected threat.",
        reason: "Helps users understand security risks instead of blindly trusting the software."
      }
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "TensorFlow",
      "Python",
      "Machine Learning",
      "Chrome Extension API",
      "Tailwind CSS"
    ],
    lessonsLearned: [
      {
        title: "Security Requires Layers",
        description: "No single detection technique is sufficient against modern phishing attacks."
      },
      {
        title: "Explainability Builds Trust",
        description: "Users respond better to security systems that explain why something is dangerous."
      },
      {
        title: "Performance Matters",
        description: "Security tools must remain lightweight to avoid disrupting browsing."
      },
      {
        title: "Modular Architecture",
        description: "Independent security engines make it easier to improve detection over time."
      }
    ],
    gallery: [
      {
        src: "/images/projects/safesurf/dashboard.png",
        alt: "Main Dashboard",
        caption: "Main Dashboard section",
        colSpan: 2
      },
      {
        src: "/images/projects/safesurf/website-analysis.png",
        alt: "Website Analysis",
        caption: "Website Analysis feature"
      },
      {
        src: "/images/projects/safesurf/website-analysis-2.png",
        alt: "Website Analysis Details",
        caption: "Website Analysis Details / Deep Scan section"
      },
      {
        src: "/images/projects/safesurf/browser-extension.png",
        alt: "Browser Extension",
        caption: "Browser Extension feature",
        colSpan: 2
      },
      {
        src: "/images/projects/safesurf/phishing-detection-email.png",
        alt: "Email Phishing Detection",
        caption: "Email Phishing Detection feature"
      },
      {
        src: "/images/projects/safesurf/phishing-detection-messages.png",
        alt: "SMS Phishing Detection",
        caption: "SMS / Message Phishing Detection feature"
      },
      {
        src: "/images/projects/safesurf/features.png",
        alt: "Platform Features",
        caption: "Platform Features section",
        colSpan: 2
      },
      {
        src: "/images/projects/safesurf/analytics.png",
        alt: "Analytics & Insights",
        caption: "Analytics & Insights section",
        colSpan: 2
      }
    ]
  },
  // Temporarily disabled per user request
  /*
  {
    slug: "blue-carbon-chain",
    title: "Blue Carbon",
    year: "2023",
    roles: ["Blockchain", "UX Research"],
    description: "Tokenizing mangrove restoration efforts to bring transparency to the carbon offset market.",
    bgColor: "#DCE1E3",
    accent: "#1A3A3A",
    gridRef: "GRID-D4-W",
    githubUrl: "https://github.com/Gameonixx",
    demoUrl: "https://github.com/Gameonixx",
    caseStudyUrl: "/projects/blue-carbon-chain",
    details: {
      problem: "The voluntary carbon market lacked transparency, making it difficult for corporations to verify that their investments actually funded ecological restoration.",
      research: "Field research with conservationists showed that satellite data combined with local IoT sensors could provide indisputable proof of mangrove growth.",
      solution: "Designed a dApp that tokenizes verified carbon offsets. Each token represents a specific, geo-fenced mangrove cluster, tracked in real-time.",
      architecture: "Solidity smart contracts deployed on Polygon, Next.js frontend, and Chainlink oracles bridging satellite NDVI data.",
      outcome: "Secured $2M in initial offset commitments and provided transparent funding directly to local coastal communities."
    }
  }
  */
];
