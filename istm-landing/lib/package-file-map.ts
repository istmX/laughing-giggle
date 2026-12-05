// Extracted from the Package File Map tables in istmX/skills SKILL.md files.
export interface PackageFileEntry {
  file: string;
  purpose: string;
  whenToRead: string;
}

export const PACKAGE_FILE_MAP: Record<string, PackageFileEntry[]> = {
  "istmx-architecture": [
    { file: "templates/project-overview.md", purpose: "Skeleton for product vision, audience, domain entities, and core journeys", whenToRead: "Before writing root project-overview.md" },
    { file: "templates/architecture.md", purpose: "Skeleton for tech stack, module boundaries, data models, auth, and flows", whenToRead: "Before writing root architecture.md" },
    { file: "templates/AGENTS.md", purpose: "Operational engineering rules & conventions block for root AGENTS.md", whenToRead: "Before creating or updating root AGENTS.md" },
    { file: "templates/progress.md", purpose: "Live execution progress, interview decisions, and root file status tracker", whenToRead: "At the start and end of every architecture run" },
    { file: "references/boundary-audits.md", purpose: "Mechanical rg import-direction audits, Composition Root rules, and 4 pre-coding questions", whenToRead: "When auditing boundaries or designing new modules" },
    { file: "references/reverse-engineering.md", purpose: "Step-by-step manifest, schema, route, and convention ingestion for existing repos", whenToRead: "During Track 2 (--codebase / brownfield)" },
    { file: "references/clean-architecture-full.md", purpose: "Full Clean Architecture rules, dependency inversion, policy ownership, and review report format", whenToRead: "When enforcing or reviewing strict layer separation" },
    { file: "references/software-design-philosophy.md", purpose: "Deep modules vs. shallow class bloat, information hiding, and complexity management", whenToRead: "When designing module interfaces and boundaries" },
  ],
  "istmx-devops": [
    { file: "references/cicd-pipeline.md", purpose: "Multi-stage CI/CD gates, caching, artifact signing, and environment promotion", whenToRead: "When creating or fixing GitHub Actions / GitLab CI pipelines" },
    { file: "references/docker.md", purpose: "Multi-stage builds, non-root users, minimal base images, .dockerignore, layer caching", whenToRead: "When authoring or auditing Dockerfile / docker-compose.yml" },
    { file: "references/kubernetes.md", purpose: "Deployments, resource requests/limits, PDBs, probes, HPAs, and NetworkPolicies", whenToRead: "When writing or reviewing Kubernetes manifests / Helm charts" },
    { file: "references/deployment-rollbacks.md", purpose: "Blue-green, canary rollouts, feature-flag decoupling, and automated rollback triggers", whenToRead: "Before deploying risky changes or schema migrations" },
    { file: "references/infrastructure.md", purpose: "Terraform module structure, state locking, IAM least-privilege, and tagging", whenToRead: "When provisioning or reviewing IaC" },
    { file: "references/observability.md", purpose: "Structured JSON logging, RED/USE metrics, OpenTelemetry tracing, and SLO burn alerts", whenToRead: "When instrumenting services or configuring alerts" },
    { file: "references/incident-triage.md", purpose: "Severity classification, live triage runbook, containment, and blameless postmortems", whenToRead: "During active production incidents or post-incident reviews" },
    { file: "scripts/analyze_deployment_risk.py", purpose: "Evaluates deployment risk from changed files, migrations, and rollout config (--help)", whenToRead: "Before merging high-risk PRs or running releases" },
    { file: "scripts/validate_dockerfile.sh", purpose: "Audits Dockerfile for root user, unpinned tags, missing healthcheck, and cache leaks", whenToRead: "Whenever modifying container definitions" },
    { file: "scripts/check_services.sh", purpose: "Probes service endpoints and reports availability/latency diagnostics", whenToRead: "During local/staging smoke checks or triage" },
  ],
};
