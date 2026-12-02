export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ScreenshotSlotConfig {
  id: string;
  shortLabel: string;
  category: "Public" | "Candidate" | "Recruiter" | "Workspace" | "Mobile";
  title: string;
  caption: string;
  /**
   * Image path inside `public/images/devhire/`, or `null` for architectural placeholder.
   */
  imageSrc: string | null;
  orientation?: "desktop" | "mobile";
  aspectLabel: string;
  recommendedPath: string;
}

export interface FeaturedProjectConfig {
  slug: string;
  badge: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  techStack: string[];
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
  caseStudyHref: string;
  screenshots: ScreenshotSlotConfig[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  highlights: string[];
  /**
   * Set to a valid URL when ready. Unavailable links (`null`) remain hidden in the UI.
   */
  liveUrl: string | null;
  repoUrl: string | null;
  caseStudyHref: string | null;
}

export interface TimelineEntry {
  id: string;
  type: "education" | "experience" | "certification";
  statusLabel: string;
  title: string;
  organization: string;
  timeframe: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export const portfolioConfig = {
  site: {
    baseUrl: "https://abishekruban-portfolio.netlify.app",
    title: "Abishek Ruban — Aspiring Software Engineer & Full-Stack Developer",
    description:
      "Placement-focused software engineering portfolio of Abishek Ruban. Showcasing full-stack web applications, secure backend architectures, database integration, and DevHire.",
    locale: "en_US",
    copyrightYear: "2026",
  },
  personal: {
    name: "Abishek Ruban",
    monogram: "AR",
    role: "Aspiring Software Engineer | Full-Stack Developer",
    heroDescription:
      "I build modern, scalable web applications with a focus on practical problem-solving, secure backend systems, and intuitive user experiences.",
    academicStage: "Third-Year College Student",
    availability: {
      available: true,
      badgeText: "Available for Software Engineering Internships",
      detailText:
        "Actively seeking software engineering and full-stack development internship opportunities where I can contribute to production systems, backend APIs, and user-facing features.",
    },
    /**
     * Resume configuration:
     * Place your PDF in `public/resume.pdf` and set `url: "/resume.pdf"` below.
     * While `url` is `null`, Resume buttons are automatically hidden across the site.
     */
    resume: {
      url: null as string | null,
      fileName: "Abishek_Ruban_Resume.pdf",
      label: "Download Resume",
      navLabel: "Resume",
    },
    links: {
      github: "https://github.com/abishekruban24",
      /**
       * Replace `null` with your LinkedIn profile URL (e.g. "https://www.linkedin.com/in/your-handle")
       * when ready. While `null`, a clean non-broken placeholder badge is displayed.
       */
      linkedin: null as string | null,
      /**
       * Replace `null` with your email address (e.g. "abishek@example.com") when ready.
       * Once set, the Contact section enables mailto and one-click Copy Email actions.
       */
      email: null as string | null,
    },
  },
  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Education", href: "/#education" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  about: {
    eyebrow: "About Me",
    heading: "Engineering software with clarity, security, and practical intent.",
    paragraphs: [
      "I am a third-year college student pursuing a career in software engineering and full-stack web development. My focus centers on turning real-world workflows into reliable, maintainable applications—from responsive frontend interfaces to structured backend APIs.",
      "Across my projects, I prioritize database integration, authentication, role-based access control, and application security. I enjoy taking ideas from schema design and API architecture all the way through to cloud deployment and iterative refinement.",
    ],
    pillars: [
      {
        title: "Full-Stack Web Development",
        detail:
          "Building cohesive end-to-end applications with TypeScript, React, Next.js, and modern component systems.",
      },
      {
        title: "Backend Systems & APIs",
        detail:
          "Designing structured REST endpoints and business logic using Spring Boot, Next.js Route Handlers, and validation layers.",
      },
      {
        title: "Database Integration",
        detail:
          "Modeling relational schemas and transactional data flows with PostgreSQL, MySQL, Prisma ORM, JPA, and Redis.",
      },
      {
        title: "Authentication & Security",
        detail:
          "Implementing role-based access control, session handling, rate limiting, and token security via Auth.js, Spring Security, and JWT.",
      },
    ],
  },
  skills: {
    eyebrow: "Technical Stack",
    heading: "Core technologies I build and ship with.",
    description:
      "Organized across application layers—from systems and object-oriented programming languages to database engines, security frameworks, and deployment tooling.",
    categories: [
      {
        id: "programming",
        title: "Programming",
        subtitle: "Core languages & problem solving",
        skills: ["Python", "Java", "JavaScript", "TypeScript", "C++"],
      },
      {
        id: "frontend",
        title: "Frontend",
        subtitle: "Interfaces & responsive styling",
        skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
      },
      {
        id: "backend",
        title: "Backend",
        subtitle: "APIs, security & auth flows",
        skills: ["Spring Boot", "REST APIs", "Spring Security", "JWT", "Auth.js"],
      },
      {
        id: "database",
        title: "Database",
        subtitle: "Relational modeling & caching",
        skills: ["PostgreSQL", "MySQL", "Prisma", "Redis"],
      },
      {
        id: "tools",
        title: "Tools & Deployment",
        subtitle: "Workflow, containers & docs",
        skills: ["Git", "GitHub", "VS Code", "Docker", "Maven", "Vercel", "Swagger"],
      },
    ] satisfies SkillCategory[],
  },
  featuredProject: {
    slug: "devhire",
    badge: "Flagship Featured Project",
    category: "Full-Stack Web Application",
    title: "DevHire — Smart Technical Recruitment Platform",
    shortTitle: "DevHire",
    description:
      "A full-stack technical recruitment platform connecting candidates and recruiters through job management, application tracking, timed coding assessments, technical evaluations and role-based dashboards.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
      "Auth.js",
      "Upstash Redis",
      "Neon",
      "Vercel",
    ],
    highlights: [
      "Candidate & recruiter authentication (Auth.js v5)",
      "Role-based access control & company multi-tenancy",
      "Job requisition creation, filtering & discovery",
      "Structured application pipeline & status tracking",
      "Assessment invitations with duplicate & retest guards",
      "Timed Monaco coding workspace & server-clock deadlines",
      "Debounced code autosaving & immutable submissions",
      "Manual technical evaluation & rubric feedback",
      "Published candidate results & score history",
      "Upstash Redis sliding-window rate limiting",
      "Neon Serverless PostgreSQL (strict TLS) & Vercel hosting",
    ],
    liveUrl: "https://devhire-ten.vercel.app",
    repoUrl: "https://github.com/abishekruban24/devhire",
    caseStudyHref: "/projects/devhire",
    screenshots: [
      {
        id: "homepage",
        shortLabel: "Homepage",
        category: "Public",
        title: "Platform Landing Page & Role Entry Points",
        caption:
          "Responsive public entry point introducing the technical hiring workflow with dedicated Candidate and Recruiter onboarding paths.",
        imageSrc: "/images/devhire/homepage.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Live Production Capture",
        recommendedPath: "public/images/devhire/homepage.png",
      },
      {
        id: "candidate-dashboard",
        shortLabel: "Candidate Hub",
        category: "Candidate",
        title: "Candidate Engineering Hub & Pipeline Overview",
        caption:
          "Electric-blue candidate portal displaying profile strength, recently published roles, active application stages, and assessment results.",
        imageSrc: "/images/devhire/candidate-dashboard.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Candidate Console",
        recommendedPath: "public/images/devhire/candidate-dashboard.png",
      },
      {
        id: "recruiter-dashboard",
        shortLabel: "Recruiter Suite",
        category: "Recruiter",
        title: "Recruiter Management Suite & Hiring Funnel",
        caption:
          "Purple-accented employer console tracking live job requisitions, applicant pipeline stages, evaluation queues, and conversion metrics.",
        imageSrc: "/images/devhire/recruiter-dashboard.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Recruiter Console",
        recommendedPath: "public/images/devhire/recruiter-dashboard.png",
      },
      {
        id: "coding-workspace",
        shortLabel: "Coding Workspace",
        category: "Workspace",
        title: "Timed Monaco Coding Assessment Workspace",
        caption:
          "Split-pane coding environment with problem specifications, visible sample cases, server-authoritative countdown timer, and 1.5s debounced autosave.",
        imageSrc: "/images/devhire/coding-workspace.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Monaco Assessment Workspace",
        recommendedPath: "public/images/devhire/coding-workspace.png",
      },
      {
        id: "job-management",
        shortLabel: "Job Management",
        category: "Recruiter",
        title: "Job Requisition Management & Lifecycle Controls",
        caption:
          "Company-scoped requisition workspace supporting draft, published, closed, and archived hiring roles with applicant counts.",
        imageSrc: "/images/devhire/job-management.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Job Management",
        recommendedPath: "public/images/devhire/job-management.png",
      },
      {
        id: "assessment-results",
        shortLabel: "Assessment Results",
        category: "Candidate",
        title: "Published Assessment Results & Recruiter Feedback",
        caption:
          "Transparent evaluation view presenting published scores, passing thresholds, recruiter review commentary, and read-only submitted solutions.",
        imageSrc: "/images/devhire/assessment-results.png",
        orientation: "desktop",
        aspectLabel: "1440×900 · Published Evaluation",
        recommendedPath: "public/images/devhire/assessment-results.png",
      },
      {
        id: "mobile-candidate",
        shortLabel: "Mobile Candidate",
        category: "Mobile",
        title: "Responsive Mobile Interface — Candidate Hub",
        caption:
          "390px mobile-first layout preserving navigation tabs, profile telemetry, and job discovery cards without horizontal overflow.",
        imageSrc: "/images/devhire/mobile-candidate.png",
        orientation: "mobile",
        aspectLabel: "390×844 · Mobile Candidate Viewport",
        recommendedPath: "public/images/devhire/mobile-candidate.png",
      },
      {
        id: "mobile-recruiter",
        shortLabel: "Mobile Recruiter",
        category: "Mobile",
        title: "Responsive Mobile Interface — Recruiter Console",
        caption:
          "Mobile-optimized employer dashboard surfacing hiring actions, quick review queues, and pipeline summaries on compact viewports.",
        imageSrc: "/images/devhire/mobile-recruiter.png",
        orientation: "mobile",
        aspectLabel: "390×844 · Mobile Recruiter Viewport",
        recommendedPath: "public/images/devhire/mobile-recruiter.png",
      },
    ],
  } satisfies FeaturedProjectConfig,
  additionalProjects: [
    {
      id: "academic-integrity-tracker",
      title: "Academic Integrity Case Tracker",
      category: "Backend & Security System",
      description:
        "A role-aware backend case management service built to track, document, and audit academic integrity cases with JWT authentication, Spring Security rules, relational persistence in MySQL, and interactive Swagger API documentation.",
      techStack: [
        "Java",
        "Spring Boot",
        "MySQL",
        "JWT",
        "Spring Security",
        "JPA",
        "Swagger",
      ],
      highlights: [
        "Stateless JWT authentication and route protection via Spring Security",
        "Relational case and evidence entities mapped with JPA and MySQL",
        "Interactive OpenAPI / Swagger endpoints for testing and verification",
      ],
      liveUrl: null,
      repoUrl: null,
      caseStudyHref: null,
    },
    {
      id: "logistics-dock-management",
      title: "Logistics Dock Management System",
      category: "Database-Backed Operations",
      description:
        "A Java and Spring Boot application focused on coordinating dock assignments, shipment schedules, and facility slot tracking through a structured relational database backend.",
      techStack: ["Java", "Spring Boot", "Relational Database", "REST APIs"],
      highlights: [
        "Database-backed dock scheduling and status management workflows",
        "Layered Spring Boot service and persistence architecture",
        "Designed for clean operational tracking and data consistency",
      ],
      liveUrl: null,
      repoUrl: null,
      caseStudyHref: null,
    },
    {
      id: "car-showroom-website",
      title: "Car Showroom Website",
      category: "Frontend Web Interface",
      description:
        "A responsive vehicle showcase interface built with semantic HTML, modern CSS layout techniques, and vanilla JavaScript interactivity for browsing showroom models.",
      techStack: ["HTML", "CSS", "JavaScript"],
      highlights: [
        "Structured model showcase cards with clean responsive grid layouts",
        "Interactive client-side browsing controls using vanilla JavaScript",
        "Built from core web fundamentals without heavy framework overhead",
      ],
      liveUrl: null,
      repoUrl: null,
      caseStudyHref: null,
    },
  ] satisfies ProjectItem[],
  timeline: {
    eyebrow: "Education & Experience",
    heading: "Academic foundation and placement readiness.",
    description:
      "All institutional and credential placeholders below can be updated directly inside src/config/portfolio.ts.",
    items: [
      {
        id: "undergraduate-degree",
        type: "education",
        statusLabel: "In Progress · Third Year",
        title: "Bachelor's Degree in Computer Science / Software Engineering (Editable Placeholder)",
        organization: "[College / University Name — Update in portfolio.ts]",
        timeframe: "Expected Graduation: [Year — e.g. 2027]",
        description:
          "Third-year undergraduate student focusing on data structures, object-oriented programming, database management systems, backend engineering, and full-stack application development.",
        tags: ["Third-Year Student", "Core CS Fundamentals", "Software Engineering"],
        isPlaceholder: true,
      },
      {
        id: "internship-track",
        type: "experience",
        statusLabel: "Placement Target",
        title: "Software Engineering / Full-Stack Internship (Placeholder)",
        organization: "[Internship / Organization — Add When Completed]",
        timeframe: "Available for Upcoming Cycles",
        description:
          "Open to hands-on engineering internships involving React/Next.js, Java/Spring Boot, relational databases, REST APIs, and production software workflows.",
        tags: ["Internship Ready", "Full-Stack", "Backend Systems"],
        isPlaceholder: true,
      },
      {
        id: "certifications-track",
        type: "certification",
        statusLabel: "Credentials Slot",
        title: "Technical Certifications & Coursework (Editable Placeholder)",
        organization: "[Issuing Organization — Add Verified Credentials]",
        timeframe: "[Completion Date]",
        description:
          "Reserved slot for verified industry or academic certifications in cloud, backend engineering, or database systems once added to configuration.",
        tags: ["Editable Slot", "Verified Credentials Only"],
        isPlaceholder: true,
      },
    ] satisfies TimelineEntry[],
  },
  contact: {
    eyebrow: "Contact & Opportunities",
    heading: "Let's connect for internships and engineering roles.",
    description:
      "Reach out through verified channels below. Email copy and LinkedIn actions activate automatically once configured in src/config/portfolio.ts.",
  },
} as const;
