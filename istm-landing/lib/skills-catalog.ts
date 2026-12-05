import { WORKFLOW_DETAILS } from "@/lib/workflow-catalog";

export { WORKFLOW_PHASES } from "@/lib/workflow-catalog";

export interface SkillDoc {
  slug: string;
  name: string;
  group: "Core" | "Workflow";
  category: "Architecture & Planning" | "Code Quality & TDD" | "Backend & Systems" | "Security, Ops & ML" | "Workflow";
  tagline: string;
  overview: string;
  whyItExists: string;
  highlightPhrase: string;
  marginNote: string;
  rules: string[];
  examplePrompt: string;
  exampleOutcome: string;
  packageFiles: string[];
  tags: string[];
  featured?: boolean;
  status?: "NEW" | "UPDATED";
}

export const CORE_SKILLS: SkillDoc[] = [
  {
    slug: "istmx-architecture",
    name: "istmx-architecture",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Root project-overview.md, architecture.md, non-destructive AGENTS.md, and progress.md.",
    overview:
      "Scans your repository root first, runs a one-by-one Grill-Me discovery interview for new projects (or silently ingests codebases with --codebase), and locks structural truth into root-level files without overwriting any existing framework or tool instructions in AGENTS.md.",
    whyItExists:
      "AI coding agents drift when project boundaries live in chat history instead of the repository root. Keeping project-overview.md, architecture.md, uppercase AGENTS.md, and progress.md at the root gives every agent a shared contract.",
    highlightPhrase: "non-destructive AGENTS.md",
    marginNote: "Wraps custom rules in <!-- istmx-architecture:start/end --> so framework rules stay untouched.",
    rules: [
      "Always inspect the repo root first; never create legacy .istm-context/ folders or lowercase agents.md.",
      "Ask one Grill-Me question at a time with a Recommended option and an AI-decides option until context is complete.",
      "Enforce inward dependencies: domain/use-cases never import ORMs, HTTP frameworks, or DI containers.",
      "Maintain progress.md automatically at the repo root to record locked decisions and phase status."
    ],
    examplePrompt: "Use istmx-architecture --codebase to document this repository and check boundary leaks.",
    exampleOutcome: "Creates/updates root project-overview.md, architecture.md, AGENTS.md (marker-safe), and progress.md, plus flags any domain-to-ORM import violations.",
    packageFiles: ["SKILL.md", "templates/AGENTS.md", "templates/architecture.md", "templates/project-overview.md", "templates/progress.md", "references/boundary-audits.md", "references/reverse-engineering.md", "references/clean-architecture-full.md", "references/software-design-philosophy.md"],
    tags: ["Root Context", "Non-Destructive", "Boundary Audits", "Grill-Me"],
    featured: true,
    status: "UPDATED",
  },
  {
    slug: "istmx-clean-code",
    name: "istmx-clean-code",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "0-10 craftsmanship framework, naming, guard clauses, error handling, and Kent Beck simple design.",
    overview:
      "Enforces readable, maintainable backend and core application code: intention-revealing names, focused functions with shallow nesting, deep modules over shallow wrapper bloat, and explicit typed error handling.",
    whyItExists:
      "Generated code often works on the first run while burying business math inside route handlers and swallowing exceptions. This skill scores every change against concrete cleanliness and boundary rules.",
    highlightPhrase: "deep modules over shallow bloat",
    marginNote: "Includes 6 full reference guides covering naming, functions, comments, errors, tests, and smells.",
    rules: [
      "Apply Kent Beck's 4 Rules of Simple Design: passes tests, reveals intent, no duplication, fewest elements.",
      "Keep transport handlers thin: parse/validate input, call a use case, map the response.",
      "Zero any tolerance and no empty catch blocks; return typed domain errors or Result unions.",
      "Log unrelated smells in out-of-scope-observations.md instead of expanding the diff."
    ],
    examplePrompt: "Review src/orders/createOrder.ts using istmx-clean-code and score it out of 10.",
    exampleOutcome: "Scores the module across 6 disciplines, flags any/swallowed errors/coupled layers, and extracts clean pure domain helpers.",
    packageFiles: ["SKILL.md", "references/naming-conventions.md", "references/functions-and-methods.md", "references/comments-formatting.md", "references/error-handling.md", "references/testing-principles.md", "references/code-smells.md", "references/kent-beck-simple-design.md"],
    tags: ["0-10 Rubric", "Type Safety", "Guard Clauses", "Simple Design"],
    featured: true,
    status: "NEW",
  },
  {
    slug: "istmx-tdd-verify",
    name: "istmx-tdd-verify",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "Iron-Law TDD, systematic root-cause debugging, 3-fix breaker, and fresh verification gate.",
    overview:
      "Combines strict RED-GREEN-REFACTOR test-first discipline, legacy characterization tests, backward call-stack root-cause debugging, and a hard verification gate requiring fresh command output before any completion claim.",
    whyItExists:
      "Agents frequently claim tests pass from memory or write mirror/mock-echo assertions that never fail. This skill blocks speculative claims and forces a 3-fix architectural circuit breaker.",
    highlightPhrase: "fresh command output before claiming done",
    marginNote: "Bans 'should pass' or 'probably works' without observing exit code 0 in the current turn.",
    rules: [
      "No production code without a failing test first; delete code written before its test.",
      "Ban mirror assertions, mock-echo tests, .only(), and silent skips.",
      "Trace bugs backward to the originating boundary; stop and escalate after 3 failed fix attempts.",
      "Run the full relevant test suite, typechecker, and linter after the final edit."
    ],
    examplePrompt: "Fix the race condition in webhook processing following istmx-tdd-verify.",
    exampleOutcome: "Writes a failing deterministic reproduction test first, traces the root cause, fixes it cleanly, and proves the full suite passes.",
    packageFiles: ["SKILL.md", "references/writing-good-tests.md", "references/systematic-debugging.md", "references/root-cause-tracing.md", "references/defense-in-depth.md", "references/condition-based-waiting.md", "references/verification-before-completion.md", "references/working-with-legacy-code.md", "scripts/find-polluter.sh"],
    tags: ["Red-Green-Refactor", "Root-Cause Trace", "3-Fix Breaker", "Fresh Gate"],
    featured: true,
    status: "NEW",
  },
  {
    slug: "istmx-multi-agent",
    name: "istmx-multi-agent",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Subagent-driven development, parallel dispatch, worktree isolation, and dual review.",
    overview:
      "Coordinates multiple subagents like a distributed system: hierarchical coordinator + 2-4 workers, file-path handoffs instead of prompt bloat, git worktree isolation for parallel writers, and separate Spec Compliance vs. Code Quality reviews.",
    whyItExists:
      "Unstructured multi-agent runs overwrite each other's files, bloat context windows, and skip verification. Bounded fix loops and strict file scopes keep parallel work predictable.",
    highlightPhrase: "separate Spec Compliance from Code Quality",
    marginNote: "Includes sdd scripts, worker brief templates, and 7 orchestration reference docs.",
    rules: [
      "Isolate concurrent file-editing workers in separate git worktrees or branched workspaces.",
      "Pass specs and diffs by file path; require workers to return concise <15-line summaries.",
      "Lock allowed_files per task and park unrelated findings in out-of-scope-observations.md.",
      "Cap fix loops at 3-5 rounds with model escalation before human intervention."
    ],
    examplePrompt: "Execute the 4-task backend plan using istmx-multi-agent with isolated workers.",
    exampleOutcome: "Dispatches disjoint workers with brief files, runs independent dual reviews per task, and verifies the integrated test suite.",
    packageFiles: ["SKILL.md", "references/*", "templates/*", "scripts/*"],
    tags: ["Worktree Isolation", "Scope Lock", "Dual Review", "Context Hygiene"],
    featured: true,
    status: "UPDATED",
  },
  {
    slug: "istmx-backend-patterns",
    name: "istmx-backend-patterns",
    group: "Core",
    category: "Backend & Systems",
    tagline: "Quantitative scaling cutoffs, EXPLAIN ANALYZE, zero-downtime migrations, and resilience.",
    overview:
      "Provides concrete numeric thresholds for monolith vs. service splits, PostgreSQL scaling, connection pooling, cursor pagination, N+1 elimination, expand-migrate-contract schema changes, and Transactional Outbox reliability.",
    whyItExists:
      "Vague backend advice ('add caching', 'use microservices') causes premature complexity and table-locking migrations. Quantitative cutoffs keep decisions grounded in real QPS, storage, and latency.",
    highlightPhrase: "zero-downtime expand-migrate-contract",
    marginNote: "Ships with analyze_schema.py, capacity_calculator.py, and check_api_health.sh.",
    rules: [
      "Run EXPLAIN ANALYZE on new/modified queries; reject sequential scans on tables > 10k rows.",
      "Use cursor/keyset pagination and DataLoader/IN-clause batching to prevent N+1 queries.",
      "Add PgBouncer above 200 connections; shard only when write QPS saturates or storage > 5 TB.",
      "Use Transactional Outbox + idempotent consumers instead of dual-writing DB and queue."
    ],
    examplePrompt: "Audit our order checkout API and migration plan with istmx-backend-patterns.",
    exampleOutcome: "Replaces OFFSET pagination with cursor pagination, adds Idempotency-Key + Outbox, and converts column rename to expand-migrate-contract.",
    packageFiles: ["SKILL.md", "references/api-patterns.md", "references/database-patterns.md", "references/distributed-patterns.md", "references/scaling-patterns.md", "references/failure-analysis.md", "templates/adr.md", "scripts/analyze_schema.py", "scripts/capacity_calculator.py", "scripts/check_api_health.sh"],
    tags: ["Query Plans", "Outbox Pattern", "Zero-Downtime", "Scaling Math"],
    featured: true,
    status: "NEW",
  },
  {
    slug: "istmx-security-audit",
    name: "istmx-security-audit",
    group: "Core",
    category: "Security, Ops & ML",
    tagline: "Auth/session hardening, IDOR/SSRF prevention, STRIDE threat modeling, and secret scans.",
    overview:
      "Audits backend endpoints, authentication flows, and infrastructure for IDOR/BOLA, mass assignment, SSRF, injection, weak token lifetimes, and leaked secrets—reporting every finding with severity, exploitability, and a regression test.",
    whyItExists:
      "Security bugs happen at trust boundaries where client-supplied IDs, URLs, or payloads bypass server-side authorization or schema allowlists.",
    highlightPhrase: "default-deny authorization at every query",
    marginNote: "Includes audit_auth_surface.py, check_security_headers.sh, and scan_secrets.sh.",
    rules: [
      "Scope every resource query by authenticated owner_id/tenant_id on the server.",
      "Use 15-min RS256/ES256 JWTs + rotating opaque refresh tokens in HttpOnly cookies.",
      "Block private/loopback/link-local IPs on user-supplied URLs to prevent SSRF.",
      "Every finding must include severity, file:line, attack vector, and regression test."
    ],
    examplePrompt: "Run istmx-security-audit on src/api/ and auth middleware.",
    exampleOutcome: "Flags missing tenant scoping, tightens Zod allowlists, and runs secret + auth surface scans.",
    packageFiles: ["SKILL.md", "references/auth-patterns.md", "references/vulnerability-patterns.md", "references/compliance-checklists.md", "references/security-headers.md", "references/incident-response.md", "scripts/audit_auth_surface.py", "scripts/check_security_headers.sh", "scripts/scan_secrets.sh"],
    tags: ["Default-Deny", "Token Rotation", "SSRF Guard", "STRIDE"],
    featured: true,
    status: "NEW",
  },
  {
    slug: "istmx-brainstorming",
    name: "istmx-brainstorming",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Socratic intent discovery, approach trade-offs, design doc gate, and builder check.",
    overview: "Explores requirements, trade-offs, and edge cases before any code is written, enforcing a design-doc approval gate and fresh builder-check review.",
    whyItExists: "Jumping straight into coding locks in the wrong abstraction. Clarifying intent and trade-offs upfront prevents wasted rewrites.",
    highlightPhrase: "design doc before implementation",
    marginNote: "Includes builder-check-prompt.md for validating the resulting spec.",
    rules: [
      "Ask targeted discovery questions to uncover constraints and edge cases.",
      "Compare 2-3 architectural approaches with explicit trade-offs.",
      "Write and verify the design doc before invoking planning or implementation."
    ],
    examplePrompt: "Use istmx-brainstorming to design a multi-tenant webhook delivery service.",
    exampleOutcome: "Produces a verified design doc comparing queue topologies, retry policies, and delivery guarantees.",
    packageFiles: ["SKILL.md", "builder-check-prompt.md"],
    tags: ["Discovery", "Specs", "Trade-offs"],
  },
  {
    slug: "istmx-planning",
    name: "istmx-planning",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Bite-sized implementation plans, exact file paths, interfaces, and task execution scripts.",
    overview: "Breaks approved specs into unambiguous, ordered tasks with exact file paths, Consumes/Produces interfaces, literal test assertions, and task-start/task-done ledger scripts.",
    whyItExists: "Vague plans cause implementer agents to guess interfaces and drift across files.",
    highlightPhrase: "exact interfaces and literal assertions",
    marginNote: "Includes executing-plans.md and task-start / task-done scripts.",
    rules: [
      "Define Global Constraints and Review Focus upfront.",
      "Specify exact file paths, signatures, and Expected command outputs per task.",
      "Run a 5-point self-review against the spec before execution."
    ],
    examplePrompt: "Turn docs/webhook-spec.md into an executable task plan with istmx-planning.",
    exampleOutcome: "Generates a step-by-step plan with interface contracts and verification commands for each task.",
    packageFiles: ["SKILL.md", "references/executing-plans.md", "scripts/task-start", "scripts/task-done"],
    tags: ["Planning", "Task Ledger", "Interfaces"],
  },
  {
    slug: "istmx-code-review",
    name: "istmx-code-review",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "SHA-bounded code review, technical pushback, ADRs, design docs, and review_checklist.py.",
    overview: "Covers both requesting SHA-bounded independent reviews and responding to feedback with technical verification rather than blind sycophancy.",
    whyItExists: "Self-certified diffs miss regressions, while blind agreement with reviewer comments introduces unnecessary complexity.",
    highlightPhrase: "SHA-bounded independent review",
    marginNote: "Includes 9 senior engineering references and review_checklist.py.",
    rules: [
      "Bound every review to exact BASE_SHA..HEAD_SHA diffs.",
      "Verify reviewer feedback against codebase reality and YAGNI before changing code.",
      "Require ADRs for new external dependencies, schema changes, or API contract shifts."
    ],
    examplePrompt: "Review the diff between main and HEAD using istmx-code-review.",
    exampleOutcome: "Produces a severity-ranked review with exact file:line findings and production readiness checks.",
    packageFiles: ["SKILL.md", "code-reviewer.md", "references/*", "scripts/review_checklist.py"],
    tags: ["Code Review", "ADRs", "Pushback"],
  },
  {
    slug: "istmx-ddia-systems",
    name: "istmx-ddia-systems",
    group: "Core",
    category: "Backend & Systems",
    tagline: "Data models, storage engines, replication, partitioning, transactions, and chaos engineering.",
    overview: "Deep distributed data systems principles covering LSM vs. B-trees, replication lag anomalies, hash/range partitioning, isolation levels (write skew, SSI), CDC, sagas, and production stability patterns.",
    whyItExists: "Most databases default to Read Committed or Snapshot Isolation, silently allowing write skew and dual-write race conditions.",
    highlightPhrase: "explicit isolation and CDC over dual writes",
    marginNote: "Distills 13 deep references across data systems and production stability.",
    rules: [
      "Never assume serializable isolation; use SELECT FOR UPDATE or SSI on check-then-act invariants.",
      "Prefer CDC or transactional outbox over uncoordinated dual writes.",
      "Protect every outbound dependency with timeouts, circuit breakers, and bulkheads."
    ],
    examplePrompt: "Check our ledger transfer transaction for write skew using istmx-ddia-systems.",
    exampleOutcome: "Identifies snapshot isolation race conditions and enforces atomic conditional updates or pessimistic locking.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["DDIA", "Transactions", "Replication", "Stability"],
  },
  {
    slug: "istmx-system-design",
    name: "istmx-system-design",
    group: "Core",
    category: "Backend & Systems",
    tagline: "4-step system design, capacity math, building blocks, DB scaling, and worked examples.",
    overview: "Guides end-to-end system design from requirements and back-of-the-envelope QPS/storage estimation to load balancers, caching, queues, and canonical architectures.",
    whyItExists: "Architectural choices without capacity math either over-engineer an MVP or collapse under 10x traffic.",
    highlightPhrase: "back-of-the-envelope capacity math",
    marginNote: "Includes 8 reference guides with worked system designs.",
    rules: [
      "Estimate read/write QPS, payload size, and 5-year storage before picking components.",
      "Scale in order: vertical, cache-aside, async queues, read replicas, sharding last.",
      "Document failure modes, RPO/RTO targets, and observability metrics."
    ],
    examplePrompt: "Design a distributed rate limiter for 50k QPS using istmx-system-design.",
    exampleOutcome: "Delivers capacity math, Redis Lua token-bucket design, failure modes, and fallback behavior.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["System Design", "Capacity Math", "Scaling"],
  },
  {
    slug: "istmx-ddd",
    name: "istmx-ddd",
    group: "Core",
    category: "Backend & Systems",
    tagline: "Ubiquitous language, bounded contexts, aggregates, domain events, and strategic design.",
    overview: "Models complex business domains using Bounded Contexts, Anti-Corruption Layers, small single-root Aggregates, immutable Value Objects, and Domain Events.",
    whyItExists: "Giant interconnected ORM models turn every business rule change into shotgun surgery across the codebase.",
    highlightPhrase: "small aggregates with by-ID references",
    marginNote: "Includes 6 Domain-Driven Design reference modules.",
    rules: [
      "Keep aggregates small and reference other aggregates by ID only.",
      "Protect core domain models from external schemas with Anti-Corruption Layers.",
      "Split services only along proven Bounded Contexts—never build a distributed monolith."
    ],
    examplePrompt: "Model the billing and subscription bounded contexts with istmx-ddd.",
    exampleOutcome: "Defines clean context boundaries, value objects, domain events, and repository ports.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["DDD", "Bounded Contexts", "Aggregates"],
  },
  {
    slug: "istmx-postgres-design",
    name: "istmx-postgres-design",
    group: "Core",
    category: "Backend & Systems",
    tagline: "PostgreSQL table design, indexing, partitioning, and SQL optimization patterns.",
    overview: "Enforces PostgreSQL best practices: 3NF normalization, BIGINT identity / UUIDv7 keys, TIMESTAMPTZ, NUMERIC for money, explicit FK indexes, partial indexes, and declarative partitioning.",
    whyItExists: "PostgreSQL does not auto-index foreign keys, and poor column types (timestamp without tz, float for money, varchar(n)) cause painful migrations later.",
    highlightPhrase: "explicitly index every foreign key",
    marginNote: "Pairs table design rules with SQL optimization patterns.",
    rules: [
      "Use BIGINT GENERATED ALWAYS AS IDENTITY or UUIDv7, TIMESTAMPTZ, and NUMERIC/minor units for money.",
      "Index all foreign keys and use partial/composite indexes matched to real WHERE clauses.",
      "Use declarative range/hash partitioning for tables exceeding 100M rows."
    ],
    examplePrompt: "Review our PostgreSQL schema in drizzle/schema.ts using istmx-postgres-design.",
    exampleOutcome: "Identifies unindexed FKs, fixes timestamp/money types, and recommends partial indexes.",
    packageFiles: ["SKILL.md", "references/sql-optimization-patterns.md"],
    tags: ["PostgreSQL", "Indexing", "SQL"],
  },
  {
    slug: "istmx-refactoring",
    name: "istmx-refactoring",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "Safe green-to-green refactoring, smell catalog, and simplifying conditionals.",
    overview: "Provides systematic green-to-green refactorings for composing methods, moving features, curing primitive obsession, and simplifying nested conditionals.",
    whyItExists: "Big-bang rewrites break behavior. Small, test-backed transformations keep the build green on every step.",
    highlightPhrase: "small green-to-green steps",
    marginNote: "Includes 6 refactoring pattern references.",
    rules: [
      "Never mix structural refactoring with behavior changes in the same step.",
      "Use guard clauses, polymorphism, or lookup tables to eliminate deep switch/if chains.",
      "Revert immediately if tests turn red mid-refactoring."
    ],
    examplePrompt: "Simplify the nested pricing conditionals in src/billing/calc.ts with istmx-refactoring.",
    exampleOutcome: "Replaces nested branches with clean guard clauses and a strategy lookup table under green tests.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["Refactoring", "Code Smells", "Conditionals"],
  },
  {
    slug: "istmx-legacy-code",
    name: "istmx-legacy-code",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "Legacy change algorithm, seams, characterization tests, and dependency breaking.",
    overview: "Applies Michael Feathers' legacy code change algorithm: find seams, break dependencies safely, write characterization tests, and wrap or sprout new logic.",
    whyItExists: "Editing untested legacy code blindly introduces silent regressions.",
    highlightPhrase: "cover and modify, never edit and pray",
    marginNote: "Includes seams, dependency-breaking catalog, and case studies.",
    rules: [
      "Pin existing observable behavior with characterization tests before modifying logic.",
      "Use object seams, Sprout Method/Class, or Wrap Method/Class to isolate new code.",
      "Log discovered bugs as-is instead of silently altering legacy behavior mid-refactor."
    ],
    examplePrompt: "Add tax calculation safely to our legacy invoice runner using istmx-legacy-code.",
    exampleOutcome: "Introduces a characterization test suite, extracts a seam, and sprouts tested tax logic.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["Legacy Code", "Seams", "Characterization"],
  },
  {
    slug: "istmx-pragmatic-eng",
    name: "istmx-pragmatic-eng",
    group: "Core",
    category: "Code Quality & TDD",
    tagline: "Orthogonality, tracer bullets, Design by Contract, reversibility, and estimation.",
    overview: "Applies Pragmatic Programmer principles: knowledge-level DRY, decoupled orthogonal modules, end-to-end tracer bullets, assertions, and reversible architecture decisions.",
    whyItExists: "Fixing broken windows and keeping decisions reversible prevents slow architectural decay.",
    highlightPhrase: "tracer bullets and reversible choices",
    marginNote: "Includes 6 deep engineering references.",
    rules: [
      "Apply DRY to knowledge and business rules, not coincidental syntax similarity.",
      "Build thin end-to-end tracer bullets early to validate real integration seams.",
      "Crash early with explicit contracts and assertions rather than limping on invalid state."
    ],
    examplePrompt: "Evaluate our service coupling and config design with istmx-pragmatic-eng.",
    exampleOutcome: "Identifies hidden coupling and proposes orthogonal interfaces with reversible adapters.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["DRY", "Orthogonality", "Contracts"],
  },
  {
    slug: "istmx-devops",
    name: "istmx-devops",
    group: "Core",
    category: "Security, Ops & ML",
    tagline: "CI/CD pipelines, Docker, Kubernetes, rollbacks, observability, and incident triage.",
    overview: "Hardens Dockerfiles, Kubernetes manifests, CI/CD gates, progressive rollbacks, RED/USE observability, and incident triage runbooks.",
    whyItExists: "Running containers as root, missing readiness probes, or coupling DB migrations to deploys turns routine releases into outages.",
    highlightPhrase: "decouple deploy from release",
    marginNote: "Ships with validate_dockerfile.sh, analyze_deployment_risk.py, and check_services.sh.",
    rules: [
      "Use multi-stage Docker builds, pinned tags, non-root USER, and .dockerignore.",
      "Set Kubernetes resource requests/limits, liveness/readiness probes, and PodDisruptionBudgets.",
      "Emit structured JSON logs with traceId/spanId and RED/USE metrics."
    ],
    examplePrompt: "Audit our Dockerfile and GitHub Actions workflow using istmx-devops.",
    exampleOutcome: "Hardens the container to non-root multi-stage, pins action SHAs, and adds rollback gates.",
    packageFiles: ["SKILL.md", "references/*", "scripts/*"],
    tags: ["Docker", "Kubernetes", "CI/CD", "Observability"],
  },
  {
    slug: "istmx-ml-engineering",
    name: "istmx-ml-engineering",
    group: "Core",
    category: "Security, Ops & ML",
    tagline: "Classical ML, dataset triage, RAG, fine-tuning, evals, and GPU memory scripts.",
    overview: "Covers dataset quality triage, RAG retrieval/chunking pipelines, fine-tuning trade-offs, evaluation playbooks, model serving, and GPU memory estimation.",
    whyItExists: "Shipping AI/RAG features without evals or dataset triage leads to silent accuracy regressions and OOM failures.",
    highlightPhrase: "evals and dataset triage before tuning",
    marginNote: "Includes analyze_dataset.py, estimate_gpu_memory.py, and summarize_eval.py.",
    rules: [
      "Establish a baseline eval dataset before tuning prompts, chunking, or weights.",
      "Prefer retrieval/RAG improvements over fine-tuning when knowledge changes frequently.",
      "Estimate VRAM and serving latency budgets prior to deployment."
    ],
    examplePrompt: "Design an evaluation pipeline for our RAG retriever using istmx-ml-engineering.",
    exampleOutcome: "Sets up dataset triage, retrieval/generation metrics, and GPU memory sizing.",
    packageFiles: ["SKILL.md", "references/*", "scripts/*"],
    tags: ["RAG", "Evals", "Fine-Tuning", "MLOps"],
  },
  {
    slug: "istmx-harness-audit",
    name: "istmx-harness-audit",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "AI coding-agent harness audit across 6 Software Factory Stations and L0-L5 Autonomy Ladder.",
    overview: "Audits and hardens how a repository configures AI coding agents: root AGENTS.md hygiene, .agents/skills packaging, secret protection, loop-safe hooks, and CI oracle protection.",
    whyItExists: "Bloated context files, leaked tokens, or weakened test suites cap how safely an AI agent can operate autonomously.",
    highlightPhrase: "L0-L5 autonomy maturity ladder",
    marginNote: "Includes 30 deterministic checks and remediation workflow.",
    rules: [
      "Keep root AGENTS.md concise (<= 150 lines) and preserve framework instructions.",
      "Never commit bypassed permissions or raw tokens in MCP/agent configs.",
      "Protect test suites, CI configs, and AGENTS.md from silent agent weakening."
    ],
    examplePrompt: "Audit our repo's AI agent setup with istmx-harness-audit.",
    exampleOutcome: "Scores the repo on L0-L5, flags secret/hook risks, and outputs a prioritized remediation plan.",
    packageFiles: ["SKILL.md", "references/stations-and-checks.md", "references/remediation-workflow.md"],
    tags: ["Harness", "AGENTS.md", "Safety", "CI Gates"],
  },
  {
    slug: "istmx-diagnose-agent",
    name: "istmx-diagnose-agent",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Forensic agent session diagnostics, stumbles, repeated work, and token cost analysis.",
    overview: "Analyzes AI agent session transcripts to pinpoint where skills failed to trigger, where work repeated, and where token/time cost spiked.",
    whyItExists: "Improving skills requires evidence from real failed or expensive agent sessions, not guesswork.",
    highlightPhrase: "evidence-based transcript forensics",
    marginNote: "Includes 11 diagnostic prompts, redaction policy, and report templates.",
    rules: [
      "Scrub secrets and PII before bundling diagnostic reports.",
      "Separate skill-trigger failures from plan-adherence or tooling stumbles.",
      "Cite exact transcript events for every root-cause claim."
    ],
    examplePrompt: "Analyze why the agent looped during our last migration using istmx-diagnose-agent.",
    exampleOutcome: "Produces a scrubbed timeline highlighting repeated tool calls, missed triggers, and skill fixes.",
    packageFiles: ["SKILL.md", "prompts/*", "references/*", "templates/*"],
    tags: ["Diagnostics", "Transcripts", "Cost"],
  },
  {
    slug: "istmx-tech-docs",
    name: "istmx-tech-docs",
    group: "Core",
    category: "Security, Ops & ML",
    tagline: "Developer docs, API references, procedures, release notes, and code-verified doc audits.",
    overview: "Applies developer documentation standards for API references, step-by-step procedures, changelogs, migration guides, and code-verified documentation audits.",
    whyItExists: "Out-of-date docs and ambiguous CLI procedures waste developer time and break onboarding.",
    highlightPhrase: "code-verified documentation audits",
    marginNote: "Includes 7 documentation style and audit references.",
    rules: [
      "Match document type (tutorial, how-to, reference, explanation) to reader intent.",
      "Verify every command, flag, and API field against live source code.",
      "Write direct, active-voice procedures with expected outcomes."
    ],
    examplePrompt: "Audit our API docs against src/routes/ using istmx-tech-docs.",
    exampleOutcome: "Flags drifted endpoints, standardizes parameter tables, and rewrites unclear steps.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["Docs", "API Reference", "Changelogs"],
  },
  {
    slug: "istmx-team-topologies",
    name: "istmx-team-topologies",
    group: "Core",
    category: "Architecture & Planning",
    tagline: "Conway's law, 4 team types, interaction modes, cognitive load, and fracture planes.",
    overview: "Aligns software architecture with team boundaries using stream-aligned, platform, enabling, and complicated-subsystem teams plus fracture planes for splitting systems.",
    whyItExists: "Service boundaries that fight team ownership create constant cross-team coordination bottlenecks.",
    highlightPhrase: "align service boundaries to team cognitive load",
    marginNote: "Includes 5 organizational architecture references.",
    rules: [
      "Use the inverse Conway maneuver to shape team and service boundaries together.",
      "Split software along natural fracture planes (domain, cadence, regulatory, risk).",
      "Keep platform teams focused on a Thinnest Viable Platform."
    ],
    examplePrompt: "Identify fracture planes for splitting our monolith using istmx-team-topologies.",
    exampleOutcome: "Maps bounded domains to stream-aligned teams and minimizes handoff friction.",
    packageFiles: ["SKILL.md", "references/*"],
    tags: ["Team Topologies", "Conway's Law", "Boundaries"],
  },
];

export const WORKFLOW_SKILL_NAMES = [
  "istm-audit",
  "istm-autoplan",
  "istm-check",
  "istm-craft",
  "istm-cso",
  "istm-debt",
  "istm-debug",
  "istm-design-review",
  "istm-develop",
  "istm-document",
  "istm-eng-review",
  "istm-gain",
  "istm-health",
  "istm-qa",
  "istm-release",
  "istm-review",
  "istm-scope",
  "istm-ship",
  "istm-sync",
  "istm-test",
] as const;

export const WORKFLOW_SKILLS: SkillDoc[] = WORKFLOW_SKILL_NAMES.map((name) => ({
  slug: name,
  name,
  group: "Workflow",
  category: "Workflow",
  ...WORKFLOW_DETAILS[name],
}));

export const WORKFLOW_OVERVIEW: SkillDoc = {
  slug: "istm-workflow",
  name: "istm-workflow",
  group: "Workflow",
  category: "Workflow",
  tagline: "One suite of focused guides for planning, building, testing, and shipping software.",
  overview:
    "The workflow suite groups focused guides for scope, context, implementation, verification, release, and maintenance. Install all twenty in one command, or install a single guide by name. Each lands in .agents/skills/.",
  whyItExists:
    "One suite keeps the workflows easy to find without merging twenty unrelated rule sets into a single context file.",
  highlightPhrase: "one suite, twenty focused guides",
  marginNote: "Each guide stays independently documented.",
  rules: [
    "Choose the guide that matches the task.",
    "Read the guide before running its command.",
    "Each guide writes only to its own outputs.",
  ],
  examplePrompt: "/istm-review",
  exampleOutcome: "All twenty guides land in .agents/skills/ in one step.",
  packageFiles: ["20 focused SKILL.md guides", "Modes, references, and templates per guide"],
  tags: ["Workflow Suite", "Planning to Release"],
};

export const ALL_SKILLS: SkillDoc[] = [...CORE_SKILLS, ...WORKFLOW_SKILLS];
export const DIRECTORY_SKILLS: SkillDoc[] = [...CORE_SKILLS, WORKFLOW_OVERVIEW];

export function getSkillBySlug(slug: string): SkillDoc | undefined {
  return slug === WORKFLOW_OVERVIEW.slug
    ? WORKFLOW_OVERVIEW
    : ALL_SKILLS.find((s) => s.slug === slug);
}
