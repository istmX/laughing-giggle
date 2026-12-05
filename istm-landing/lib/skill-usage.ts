// Prompts are distilled from each SKILL.md in istmX/skills. Invoke the skill
// with /<name>, then give it one of the prompts below.

export const SKILL_USAGE: Record<string, string[]> = {
  "istmx-architecture": [
    "Scan this repo, ask one question at a time, then write root project-overview.md, architecture.md, AGENTS.md, and progress.md without overwriting framework rules.",
    "Use --codebase to reverse-engineer an existing app, then flag any domain-to-ORM import leaks.",
    "Fill only the missing sections in our root architecture files without replacing curated prose.",
  ],
  "istmx-brainstorming": [
    "Interview me about this feature idea, compare two approaches, and write a verified design doc before any code.",
    "Ask me one question at a time until the audience, stack, and constraints are clear.",
  ],
  "istmx-planning": [
    "Turn the approved design doc into ordered tasks with exact file paths and interfaces.",
    "Add literal verification commands and expected outputs to each task.",
  ],
  "istmx-multi-agent": [
    "Execute this plan with isolated workers, scoped file paths, and separate spec and quality reviews.",
    "Split the tasks into disjoint worktrees and cap the fix loop at three rounds.",
  ],
  "istmx-diagnose-agent": [
    "Analyze this session for repeated work, missed skill triggers, and token cost. Redact secrets first.",
    "Compare this failed session with a similar successful one and report the root cause.",
  ],
  "istmx-harness-audit": [
    "Audit this repo's agent harness across the six stations and return a prioritized remediation plan.",
    "Check AGENTS.md size, MCP configs, hooks, and test oracles, then score the autonomy ladder.",
  ],
  "istmx-clean-code": [
    "Score this module out of ten and fix naming, deep modules, guard clauses, and error handling.",
    "Flatten the nested conditionals and replace the any types with domain errors.",
    "Review this pull request for readability without expanding the diff.",
  ],
  "istmx-refactoring": [
    "Refactor this module in green-to-green steps and replace nested conditionals with guard clauses.",
    "Suggest one named transformation for each smell and apply it with tests green.",
  ],
  "istmx-legacy-code": [
    "Add this behavior to the untested module using characterization tests and a seam before changing logic.",
    "Break the static dependency and sprout a tested method for the new rule.",
  ],
  "istmx-pragmatic-eng": [
    "Find hidden coupling in this service and propose orthogonal interfaces with reversible adapters.",
    "Build a thin tracer bullet through the API, worker, and database before the full feature.",
  ],
  "istmx-tdd-verify": [
    "Write a failing test for this bug, trace the root cause backward, fix it, and rerun the full suite.",
    "Delete that mirror assertion and replace it with a test that can actually fail.",
    "Show fresh test, typecheck, and lint output before you say this is done.",
  ],
  "istmx-code-review": [
    "Review the diff from main to HEAD, rank findings by severity, and require an ADR for new dependencies.",
    "Push back on this reviewer comment with evidence from the code before changing anything.",
  ],
  "istmx-backend-patterns": [
    "Audit this API and migration plan with EXPLAIN ANALYZE, cursor pagination, and a zero-downtime rename.",
    "Replace the dual write with a transactional outbox and an idempotent consumer.",
  ],
  "istmx-system-design": [
    "Design a rate limiter for 50k QPS with capacity math, building blocks, failure modes, and a fallback.",
    "Compare a monolith and a service split for this workload using real QPS and storage numbers.",
  ],
  "istmx-ddia-systems": [
    "Check this transfer transaction for write skew and enforce atomic conditional updates.",
    "Choose a replication strategy and explain the lag anomalies we should expect.",
  ],
  "istmx-ddd": [
    "Model the billing and subscription contexts with small aggregates, value objects, and domain events.",
    "Add an anti-corruption layer around the external invoicing schema.",
  ],
  "istmx-postgres-design": [
    "Review this schema for unindexed foreign keys, wrong money types, and missing partial indexes.",
    "Design a partitioned table for 200M rows with UUIDv7 keys and TIMESTAMPTZ columns.",
  ],
  "istmx-security-audit": [
    "Audit the auth surface for tenant scoping, SSRF, secret leaks, and missing regression tests.",
    "Threat-model this endpoint with STRIDE and patch the highest severity finding.",
  ],
  "istmx-devops": [
    "Harden this Dockerfile and CI workflow, then add rollback gates and structured logs.",
    "Write a readiness probe and a PodDisruptionBudget for this deployment.",
  ],
  "istmx-ml-engineering": [
    "Design an evaluation pipeline for this RAG retriever and estimate serving memory.",
    "Improve retrieval before suggesting fine-tuning, and show the eval delta.",
  ],
  "istmx-tech-docs": [
    "Audit these API docs against the source and rewrite the procedures in active voice.",
    "Turn this README into a getting started guide with verified commands.",
  ],
  "istmx-team-topologies": [
    "Find fracture planes in this monolith and map them to stream-aligned teams.",
    "Design a thinnest viable platform for the shared deployment pipeline.",
  ],

  "istm-scope": [
    "Plan the next slice: list coarse features in order with a done-when line for each.",
    "Add this feature to the scope and mark the decisions that need an architect.",
  ],
  "istm-audit": [
    "Audit this repo and write only the missing root and nested context files.",
    "Audit just src/auth and add an area-specific agents.md without touching the root.",
  ],
  "istm-craft": [
    "Spec this feature one at a time and bind the plan to our existing tokens and architecture.",
    "Read the global blueprints first, then write the spec into .istm-context/specs/.",
  ],
  "istm-autoplan": [
    "Run the CEO, design, engineering, and DX reviews and record every decision.",
    "Apply the six decision principles to the open questions on this plan.",
  ],
  "istm-cso": [
    "Review this plan for auth, secrets, and injection risks before implementation.",
    "List the open security risks and who must decide each one.",
  ],
  "istm-eng-review": [
    "Review this plan for ownership, sequencing, and undecided load-bearing choices.",
    "Tell me which milestones can ship in parallel and which must wait.",
  ],
  "istm-develop": [
    "Build the feature from the approved spec and stop if a load-bearing decision is missing.",
    "Build the UI and logical slice in this feature, then update the scope.",
  ],
  "istm-design-review": [
    "Review the rendered page for spacing, hierarchy, and interaction polish, then fix what you find.",
    "Find the generic patterns on this screen and replace them with deliberate choices.",
  ],
  "istm-debug": [
    "Reproduce this bug, prove the root cause, apply the smallest fix, and hand off a regression test.",
    "Grep every caller of this function and fix the broken contract once.",
  ],
  "istm-test": [
    "Write tests for the uncommitted changes: happy paths, edge cases, error states, and accessibility.",
    "Read test preferences.json and pick the right strategy for each changed file.",
  ],
  "istm-check": [
    "Verify this feature against the spec, then review the diff on a different model before merge.",
    "Run verify only and report which acceptance criteria are not met.",
  ],
  "istm-ship": [
    "Merge the base branch, run tests, update VERSION and CHANGELOG, push, and open the PR.",
    "Stop the release if the test gate fails and tell me which check blocked it.",
  ],
  "istm-release": [
    "Update the release notes and docs to match what actually shipped.",
    "Sync the changelog with the merged diff and the release tag.",
  ],
  "istm-document": [
    "Draft the PR body from the real commits and diff.",
    "Write a postmortem from this incident timeline without inventing causes.",
  ],
  "istm-sync": [
    "Reconcile the root context files and scope with the code after this merge.",
    "Restore the full project context for a new session from the progress files.",
  ],
  "istm-health": [
    "Report code quality signals for this repo with evidence for each finding.",
    "Rank the top three quality risks and suggest the smallest fix for each.",
  ],
  "istm-review": [
    "Review this diff only for over-engineering and list what to delete.",
    "Find speculative abstractions and name the standard API that replaces them.",
  ],
  "istm-debt": [
    "Harvest every istm: comment into a debt ledger without changing code.",
    "Show the ceiling and upgrade path recorded for each shortcut.",
  ],
  "istm-gain": [
    "Show the measured impact from the benchmark medians.",
    "Compare code size, cost, and speed before and after the workflow.",
  ],
  "istm-qa": [
    "QA this web app at mobile, tablet, and desktop widths and fix the bugs you find.",
    "Check button feedback and layout overflow at 375px, 768px, and 1440px.",
  ],
  "istm-workflow": [
    "Show me which workflow guide fits reviewing a pull request, then help me run it.",
    "List the guides by phase and explain when to use each one.",
  ],
};
