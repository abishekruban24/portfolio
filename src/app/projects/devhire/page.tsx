import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  KeyRound,
  Layers,
  Lock,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/motion-provider";
import { DevHireScreenshotGallery } from "@/components/devhire-screenshot-gallery";
import {
  DevHireArchitectureDiagram,
  DevHireDeploymentDiagram,
} from "@/components/devhire-architecture-diagram";

export const metadata: Metadata = {
  title: `DevHire Case Study | ${portfolioConfig.personal.name}`,
  description:
    "Engineering case study of DevHire — Smart Technical Recruitment Platform built with Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM, Auth.js, Upstash Redis, Neon, and Vercel.",
  openGraph: {
    title: `DevHire — Smart Technical Recruitment Platform | ${portfolioConfig.personal.name}`,
    description: portfolioConfig.featuredProject.description,
    type: "article",
  },
};

const stackBreakdown = [
  {
    name: "Next.js",
    layer: "Frontend & App Router",
    role: "Server Components, dynamic authenticated portals, Server Actions, and edge proxy routing.",
  },
  {
    name: "TypeScript",
    layer: "End-to-End Type Safety",
    role: "Strict compile-time contracts shared across Prisma models, Server Actions, and React UI components.",
  },
  {
    name: "Tailwind CSS",
    layer: "Design System",
    role: "Responsive utility-first styling across Candidate Hub (cyan), Recruiter Suite (purple), and mobile viewports.",
  },
  {
    name: "PostgreSQL",
    layer: "Relational Engine",
    role: "ACID-compliant persistence for users, companies, requisitions, applications, attempts, and manual reviews.",
  },
  {
    name: "Prisma ORM",
    layer: "Data Access & Transactions",
    role: "Type-safe queries via @prisma/adapter-pg, schema migrations, and atomic $transaction evaluation publishing.",
  },
  {
    name: "Auth.js",
    layer: "Authentication & Sessions",
    role: "Credentials sign-in backed by bcryptjs hashes, signed HttpOnly JWT cookies, and role/company claims.",
  },
  {
    name: "Upstash Redis",
    layer: "Perimeter Rate Limiting",
    role: "HTTP serverless sliding-window rate limits protecting registration and login endpoints from brute-force spikes.",
  },
  {
    name: "Neon",
    layer: "Serverless Postgres Hosting",
    role: "PgBouncer connection pooling with enforced sslmode=verify-full cryptographic TLS certificate validation.",
  },
  {
    name: "Vercel",
    layer: "Edge & Compute Platform",
    role: "Automated GitHub CI/CD previews, global edge routing, security headers, and serverless function hosting.",
  },
];

const databaseEntities = [
  {
    model: "Company & User",
    relations: "Company 1 → N User (Recruiter) · User 1 → N Application",
    notes: "Separates candidate accounts (companyId: null) from tenant-scoped recruiters bound to a single Company.",
  },
  {
    model: "Job & Application",
    relations: "Company 1 → N Job · Job 1 → N Application",
    notes: "Enforces @@unique([jobId, candidateId]) to guarantee one active application per candidate per requisition.",
  },
  {
    model: "Assessment, Question & TestCase",
    relations: "Assessment 1 → N Question · Question 1 → N TestCase",
    notes: "Stores problem descriptions, multi-language starter code JSON, point weights, and server-only hidden test cases.",
  },
  {
    model: "AssessmentInvitation & AssessmentAttempt",
    relations: "Application 1 → N Invitation · Invitation 1 → N Attempt",
    notes: "Tracks invitation lifecycle (PENDING, STARTED, COMPLETED, REVOKED, EXPIRED) and server-side attempt deadlines.",
  },
  {
    model: "Submission, AssessmentReview & QuestionReview",
    relations: "Attempt 1 → N Submission · Attempt 1 → 1 AssessmentReview",
    notes: "Persists candidate code snapshots and locks them post-submit while storing recruiter rubric scores and feedback.",
  },
];

const securityControls = [
  {
    title: "Stateless JWT Cookies & bcryptjs Hashing",
    detail:
      "Passwords are salted and hashed with bcryptjs (cost factor 10). Auth.js v5 issues signed HttpOnly, Secure, SameSite=Lax JWT cookies containing id, role, and companyId claims.",
    icon: KeyRound,
  },
  {
    title: "Multi-Tenant Isolation & Authoritative DB Checks",
    detail:
      "Recruiter mutations scope every query with companyId filters and re-verify role/company ownership against PostgreSQL, blocking horizontal IDOR across employer tenants.",
    icon: Lock,
  },
  {
    title: "Sliding-Window Rate Limiting & Security Headers",
    detail:
      "Upstash Redis limits registration (5 req / 15 min) and login attempts (10 req / 15 min) per IP with automatic in-memory fallback, paired with CSP, HSTS, X-Frame-Options: DENY, and nosniff headers.",
    icon: ShieldCheck,
  },
  {
    title: "Hidden Test Stripping & Submission Immutability",
    detail:
      "Hidden evaluation test cases (isHidden: true) are stripped server-side before workspace serialization, deadlines are checked against server clocks, and submitted code becomes read-only.",
    icon: Database,
  },
];

const workflows = [
  {
    role: "Candidate Workflow",
    icon: Timer,
    accent: "cyan" as const,
    steps: [
      "Register a Candidate account and build an engineering profile with headline, skills, resume, and repository links.",
      "Discover published job requisitions filtered by location type (Remote, Hybrid, On-Site), role type, and compensation.",
      "Submit an application and monitor real-time progression across SUBMITTED, IN_REVIEW, ASSESSMENT_INVITED, and SHORTLISTED stages.",
      "Launch invited assessments inside a split-pane Monaco coding workspace with server-synced countdown timer and 1.5s debounced draft autosave.",
      "Finalize submission before expiration and review published evaluation scores, passing status, and recruiter commentary.",
    ],
  },
  {
    role: "Recruiter Workflow",
    icon: Users,
    accent: "purple" as const,
    steps: [
      "Register a Recruiter account provisioned with a Company tenant and configure employer profile metadata.",
      "Author and publish technical job requisitions while tracking company hiring funnel conversion metrics.",
      "Review applicant details, advance screening stages, and dispatch duplicate-protected assessment invitations.",
      "Build reusable coding assessments with custom point weights, multi-language starter templates, and visible/hidden test cases.",
      "Inspect immutable candidate code snapshots, score individual questions via rubrics, and publish results atomically inside a Prisma transaction.",
    ],
  },
];

const technicalChallenges = [
  {
    challenge: "Next.js 16 Prerendering & Dynamic Auth Evaluation",
    problem:
      "In Next.js 16 with dynamic cryptographic/cookie checks, static prerendering on authenticated dashboards and post-login redirect routes triggered build-time evaluation failures and stale client bundles.",
    solution:
      "Enforced `export const dynamic = 'force-dynamic'` on authenticated dashboard and assessment shells, consolidated role resolution directly inside Auth.js login responses, and verified account switching clears stale session claims.",
  },
  {
    challenge: "Serverless Connection Exhaustion & PostgreSQL TLS",
    problem:
      "Short-lived Vercel serverless invocations can rapidly exhaust database connections or trigger SSL validation warnings under default pg driver configurations.",
    solution:
      "Integrated `@prisma/adapter-pg` connected to Neon's PgBouncer transaction pooler, dynamically normalizing connection strings to enforce strict `sslmode=verify-full` certificate validation.",
  },
  {
    challenge: "Anti-Tampering in Timed Coding Assessments",
    problem:
      "Relying on browser clocks or transmitting full test case arrays to the client would allow timer manipulation or inspection of hidden evaluation inputs.",
    solution:
      "Calculated authoritative `expiresAt` timestamps strictly on the server at attempt start, stripped `isHidden: true` test cases before sending payloads, and rejected draft writes once server deadlines expire.",
  },
  {
    challenge: "Inconsistent Invitation State vs. Completed Attempts",
    problem:
      "Recruiter applicant tables initially checked only active invitations, causing completed assessments to display 'None sent' alongside an active invite button.",
    solution:
      "Refactored invitation queries to surface full historical invitation/attempt records per application, blocked accidental duplicate invites, and introduced an explicit, audit-logged Retest authorization flow.",
  },
];

const futureImprovements = [
  "Isolated containerized code execution workers to benchmark candidate solutions dynamically against hidden test suites without risking serverless function security.",
  "Structured CSV/JSON pipeline reporting and analytics exports for hiring teams managing high-volume internship or graduate cohorts.",
  "Collaborative technical interview scheduling linking shortlisted coding submissions directly to live interviewer scorecards.",
];

export default function DevHireCaseStudyPage() {
  const { featuredProject } = portfolioConfig;

  return (
    <div className="min-h-screen bg-[#04060a] text-slate-100">
      <Navbar />

      <main id="main-content" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40 [mask-image:radial-gradient(ellipse_75%_50%_at_50%_0%,#000_65%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-cyan-500/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-40 right-1/6 h-80 w-80 rounded-full bg-purple-500/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio Projects
          </Link>

          {/* 1. Project Overview Header */}
          <Reveal>
            <header className="mt-8 border-b border-slate-800/80 pb-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/14 px-3 py-1 font-mono text-xs font-medium text-purple-200">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  Engineering Case Study
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {featuredProject.category}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
                {featuredProject.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {featuredProject.description}
              </p>

              <ul
                aria-label="DevHire technologies"
                className="mt-6 flex flex-wrap gap-2"
              >
                {featuredProject.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-cyan-400/20 bg-slate-900/85 px-3 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:from-cyan-300 hover:to-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={featuredProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-100 transition-all hover:-translate-y-0.5 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  GitHub Repository
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </header>
          </Reveal>

          {/* 2 & 3. Problem Statement & Proposed Solution */}
          <Reveal delay={0.05}>
            <section className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="glass-panel rounded-2xl p-6">
                <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                  01 · Problem Statement
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-50">
                  Fragmented Screening &amp; Low Signal
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Early-stage technical hiring often relies on static resumes, uncoordinated email links, and unstructured coding take-homes. Candidates lack visibility into application stages or feedback, while engineering teams struggle to keep job tracking, timed coding challenges, and rubric grading synchronized in one secure system.
                </p>
              </article>

              <article className="glass-panel rounded-2xl border-cyan-400/25 p-6">
                <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                  02 · Proposed Solution
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-50">
                  Unified Role-Separated Hiring Pipeline
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  DevHire consolidates the full technical recruitment lifecycle into two purpose-built workspaces: a Candidate Engineering Hub for job discovery, timed coding assessments, and transparent feedback, paired with a Multi-Tenant Recruiter Suite for requisitions, pipeline management, assessment authoring, and structured rubric evaluation.
                </p>
              </article>
            </section>
          </Reveal>

          {/* 4. System Architecture Diagram */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                03 · System Architecture
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Serverless Request Flow &amp; Isolation Boundaries
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Engineered with Next.js 16 Server Components, authenticated Server Actions, Upstash Redis rate limiting, and PgBouncer-pooled Neon PostgreSQL.
              </p>
              <div className="mt-6">
                <DevHireArchitectureDiagram />
              </div>
            </section>
          </Reveal>

          {/* 5. Technology Stack */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                04 · Technology Stack
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Production Stack &amp; Responsibilities
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stackBreakdown.map((item) => (
                  <article
                    key={item.name}
                    className="glass-panel rounded-2xl p-5 transition-colors hover:border-cyan-400/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-slate-50">
                        {item.name}
                      </h3>
                      <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                        {item.layer}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {item.role}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 6. Database Architecture */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                05 · Database Architecture
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Relational Schema &amp; Transactional Integrity
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Normalized PostgreSQL data model managed via Prisma 7 migrations with foreign-key cascades, compound unique keys, and query indexes.
              </p>

              <div className="mt-6 space-y-3">
                {databaseEntities.map((entity) => (
                  <div
                    key={entity.model}
                    className="glass-panel flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 sm:max-w-xs">
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                        <h3 className="font-display text-sm font-bold text-slate-100">
                          {entity.model}
                        </h3>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-purple-300">
                        {entity.relations}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300 sm:flex-1">
                      {entity.notes}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 7 & 8. Candidate & Recruiter Workflows */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                06 · Role-Based Workflows
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Candidate &amp; Recruiter End-to-End Flows
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {workflows.map((flow) => {
                  const Icon = flow.icon;
                  return (
                    <article key={flow.role} className="glass-panel rounded-2xl p-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                            flow.accent === "cyan"
                              ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                              : "border-purple-400/30 bg-purple-500/10 text-purple-200"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-bold text-slate-100">
                          {flow.role}
                        </h3>
                      </div>

                      <ul className="mt-5 space-y-3">
                        {flow.steps.map((step, index) => (
                          <li
                            key={step}
                            className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-[11px] text-cyan-300">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </section>
          </Reveal>

          {/* 9. Authentication & Security */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                07 · Authentication &amp; Security
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Defense-in-Depth Controls
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {securityControls.map((ctrl) => {
                  const Icon = ctrl.icon;
                  return (
                    <article key={ctrl.title} className="glass-panel rounded-2xl p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-base font-bold text-slate-100">
                          {ctrl.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {ctrl.detail}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          </Reveal>

          {/* 10. Assessment Management */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <div className="glass-panel rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-200">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                      08 · Assessment Management
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
                      Benchmarks, Timed Workspace &amp; Manual Rubric Reviews
                    </h2>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                    <h3 className="flex items-center gap-2 font-display text-sm font-bold text-cyan-200">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      Authoring &amp; Invitations
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Recruiters create reusable coding assessments with configurable time limits, passing thresholds, visible sample cases, and hidden test specifications, backed by duplicate-invitation prevention and audit-logged retests.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                    <h3 className="flex items-center gap-2 font-display text-sm font-bold text-purple-200">
                      <FileCode2 className="h-4 w-4" aria-hidden="true" />
                      Monaco Workspace &amp; Autosave
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Candidates solve problems inside a syntax-highlighted Monaco editor supporting Python and TypeScript, automatic 1.5-second debounced code persistence, and server-clock expiration enforcement.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
                    <h3 className="flex items-center gap-2 font-display text-sm font-bold text-sky-200">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Manual Review Publication
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Recruiters grade read-only submitted solutions per question with rubric feedback, save private drafts, and publish official scores atomically inside a Prisma <code className="text-slate-200">$transaction</code>.
                    </p>
                  </div>
                </div>

                <p className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-xs leading-relaxed text-slate-400">
                  <strong className="text-slate-200">Verified Scope Note:</strong> Candidate evaluations in the deployed showcase combine timed Monaco code editing, debounced draft autosaving, and structured manual technical reviews by recruiters. Automated untrusted code execution sandboxing and live webcam/video proctoring enforcement are intentionally not claimed as active runtime features here.
                </p>
              </div>
            </section>
          </Reveal>

          {/* 11. Technical Challenges & Solutions */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                09 · Engineering Deep Dive
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Technical Challenges &amp; Solutions
              </h2>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {technicalChallenges.map((item) => (
                  <article key={item.challenge} className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-slate-50">
                        {item.challenge}
                      </h3>
                    </div>
                    <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                      <p className="text-slate-400">
                        <strong className="text-slate-200">Challenge: </strong>
                        {item.problem}
                      </p>
                      <p className="text-slate-300">
                        <strong className="text-cyan-300">Solution: </strong>
                        {item.solution}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 12. Actual Project Screenshots */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                10 · Visual Walkthrough
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Verified Production Screenshots
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Captured directly from the live{" "}
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                >
                  devhire-ten.vercel.app
                </a>{" "}
                deployment using synthetic demonstration fixtures—no personal candidate credentials or private records are exposed.
              </p>

              <div className="mt-6">
                <DevHireScreenshotGallery screenshots={featuredProject.screenshots} />
              </div>
            </section>
          </Reveal>

          {/* 13. Deployment Architecture */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <div className="flex items-center gap-2.5">
                <Cloud className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                  11 · Deployment Architecture
                </p>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50">
                Zero-Cost Serverless Cloud Topology
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Deployed end-to-end on Vercel, Neon, and Upstash free-tier managed services without background daemon dependencies.
              </p>

              <div className="mt-6">
                <DevHireDeploymentDiagram />
              </div>
            </section>
          </Reveal>

          {/* 14. Future Improvements */}
          <Reveal delay={0.06}>
            <section className="mt-14">
              <div className="glass-panel rounded-2xl border-purple-400/25 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/12 text-purple-200">
                    <Rocket className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                      12 · Future Improvements
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
                      Planned Engineering Roadmap
                    </h2>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {futureImprovements.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-purple-400/35 bg-purple-500/15 font-mono text-[11px] text-purple-200">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Server className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>Explore the live production platform or inspect the repository source.</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:-translate-y-0.5"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-100 transition-all hover:border-slate-500"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Repository
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
