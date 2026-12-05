import {
  CORE_SKILLS,
  WORKFLOW_SKILLS,
  WORKFLOW_OVERVIEW,
  type SkillDoc,
} from "@/lib/skills-catalog";

export const SITE_NAME = "IstmXSkills";
export const SITE_URL = "https://skills.istmx.xyz";
export const AUTHOR_NAME = "Aryan (istmx)";
export const AUTHOR_URL = "https://www.istmx.xyz/";

export const CORE_SKILL_COUNT = CORE_SKILLS.length;
export const WORKFLOW_SKILL_COUNT = WORKFLOW_SKILLS.length;
export const WORKFLOW_SUITE_COUNT = 1;
export const DOCUMENTED_SKILL_COUNT =
  CORE_SKILL_COUNT + WORKFLOW_SKILL_COUNT + WORKFLOW_SUITE_COUNT;

export const CORE_CATEGORIES = [
  "Architecture & Planning",
  "Code Quality & TDD",
  "Backend & Systems",
  "Security, Ops & ML",
] as const;

export const CATEGORY_COUNTS = CORE_CATEGORIES.map((category) => ({
  category,
  count: CORE_SKILLS.filter((skill) => skill.category === category).length,
}));

export const SITE_DESCRIPTION =
  `${SITE_NAME} is a modular framework for AI coding agents: ` +
  `${CORE_SKILL_COUNT} core engineering skills and ${WORKFLOW_SKILL_COUNT} focused workflow guides, ` +
  "installed individually into .agents/skills/ or ~/.agents/skills/.";

export const SKILLS_DESCRIPTION =
  `Browse ${CORE_SKILL_COUNT} core skills across architecture and planning, code quality and TDD, ` +
  `backend and systems, and security, ops and ML, plus ${WORKFLOW_SKILL_COUNT} workflow guides ` +
  "for planning, building, testing, reviewing, releasing, and maintaining software.";

export const DOCS_DESCRIPTION =
  `Read the rules, examples, and package files for ${DOCUMENTED_SKILL_COUNT} documented entries: ` +
  `${CORE_SKILL_COUNT} core skills, ${WORKFLOW_SKILL_COUNT} workflow guides, and the workflow suite overview.`;

export interface SkillInventoryEntry {
  name: string;
  group: string;
  category: string;
  description: string;
  slug: string;
  href: string;
}

export const SKILL_INVENTORY: SkillInventoryEntry[] = [
  ...CORE_SKILLS,
  ...WORKFLOW_SKILLS,
  WORKFLOW_OVERVIEW,
].map((skill: SkillDoc) => ({
  name: skill.name,
  group: skill.group,
  category: skill.category,
  description: skill.tagline,
  slug: skill.slug,
  href: `${SITE_URL}/docs/${skill.slug}`,
}));

export const SOFTWARE_APPLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  operatingSystem: "Windows, macOS, Linux",
  applicationCategory: "DeveloperApplication",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  author: {
    "@type": "Person",
    name: "Aryan",
    alternateName: "istmx",
    url: AUTHOR_URL,
  },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: SKILL_INVENTORY.map(
    (entry) => `${entry.name}: ${entry.description}`,
  ),
  hasPart: SKILL_INVENTORY.map((entry) => ({
    "@type": "SoftwareApplication",
    name: entry.name,
    description: entry.description,
    url: entry.href,
  })),
};
