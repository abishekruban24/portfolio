import {
  ArrowDown,
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Globe,
  Lock,
  Server,
  Shield,
  Zap,
} from "lucide-react";

export function DevHireArchitectureDiagram() {
  return (
    <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-8">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative space-y-6">
        {/* Layer 1: Client & Edge */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800/90 bg-[#060a13]/90 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                  Tier 1 · Browser Layer
                </p>
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Desktop &amp; Mobile Clients
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              Responsive Next.js UI across Candidate Hub, Recruiter Suite, and Monaco coding workspace over HTTPS/TLS 1.3.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#060a13]/90 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/10 text-purple-300">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-purple-300 uppercase">
                  Tier 2 · Vercel Edge
                </p>
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Edge Routing &amp; Security Headers
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              Enforces CSP, HSTS, X-Frame-Options: DENY, nosniff, and edge proxy session routing before requests enter Node runtime.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1 font-mono text-[11px] text-cyan-300">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Authorized Requests &amp; Server Action Payloads</span>
          </div>
        </div>

        {/* Layer 2: Next.js Application Runtime */}
        <div className="rounded-2xl border border-cyan-400/25 bg-[#080d18]/90 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                  Tier 3 · Vercel Serverless Runtime
                </p>
                <h3 className="font-display text-sm font-bold text-slate-50 sm:text-base">
                  Next.js 16 App Router (Server Components + Server Actions)
                </h3>
              </div>
            </div>
            <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
              TypeScript Strict
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/75 p-3">
              <p className="font-mono text-xs font-semibold text-cyan-200">
                Protected RSC Shells
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                <code className="text-slate-300">/candidate/dashboard</code>,{" "}
                <code className="text-slate-300">/recruiter/dashboard</code>, and{" "}
                <code className="text-slate-300">/candidate/assessment/[id]</code>{" "}
                verify sessions dynamically on every request.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/75 p-3">
              <p className="font-mono text-xs font-semibold text-purple-200">
                Domain Server Actions
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                Modular domain handlers for auth, jobs, applications, assessments, attempt autosave, and atomic manual rubric reviews.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/75 p-3">
              <p className="font-mono text-xs font-semibold text-sky-200">
                Auth.js v5 &amp; Guardrails
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                Stateless HttpOnly JWT cookies paired with DB role verification and company multi-tenant filters.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1 font-mono text-[11px] text-cyan-300">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>@prisma/adapter-pg + strict sslmode=verify-full</span>
            </span>
          </div>
          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1 font-mono text-[11px] text-purple-300">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>HTTPS REST · Sliding Window Counter</span>
            </span>
          </div>
        </div>

        {/* Layer 3: Data & Perimeter Persistence */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-cyan-400/25 bg-[#060a13]/90 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Database className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                  Tier 4A · Relational Store
                </p>
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Neon Serverless PostgreSQL
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              PgBouncer transaction pooling prevents serverless connection exhaustion while Prisma 7 enforces normalized foreign keys, unique constraints, and atomic transactions.
            </p>
          </div>

          <div className="rounded-2xl border border-purple-400/25 bg-[#060a13]/90 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/10 text-purple-300">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-purple-300 uppercase">
                  Tier 4B · Rate Limiting
                </p>
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Upstash Serverless Redis
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              HTTP-based serverless Redis enforcing sliding-window limits on registration and login requests with graceful in-memory fallback.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DevHireDeploymentDiagram() {
  const nodes = [
    {
      title: "GitHub Repository",
      subtitle: "abishekruban24/devhire",
      detail: "Main branch integration triggers automatic preview & production deployments.",
      icon: Server,
      accent: "cyan" as const,
    },
    {
      title: "Vercel Cloud Hosting",
      subtitle: "Edge CDN + Serverless",
      detail: "Hosts Next.js 16 production build, RSC routes, and Server Actions on free-tier infrastructure.",
      icon: Cloud,
      accent: "purple" as const,
    },
    {
      title: "Neon + Upstash Data Plane",
      subtitle: "TLS PostgreSQL & Redis",
      detail: "PgBouncer pooled PostgreSQL storage paired with Upstash REST Redis for perimeter throttling.",
      icon: Lock,
      accent: "cyan" as const,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {nodes.map((node, index) => {
        const Icon = node.icon;
        return (
          <div
            key={node.title}
            className="glass-panel relative flex flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                    node.accent === "cyan"
                      ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      : "border-purple-400/30 bg-purple-500/10 text-purple-300"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {index < nodes.length - 1 ? (
                  <ArrowRight
                    className="hidden h-4 w-4 text-slate-600 md:block"
                    aria-hidden="true"
                  />
                ) : null}
              </div>

              <h3 className="mt-4 font-display text-base font-bold text-slate-100">
                {node.title}
              </h3>
              <p className="font-mono text-[11px] text-cyan-300">
                {node.subtitle}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                {node.detail}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
