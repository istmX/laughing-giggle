import type { Metadata } from "next";
import {
  CORE_SKILL_COUNT,
  SITE_NAME,
  SITE_URL,
  SKILLS_DESCRIPTION,
  SKILL_INVENTORY,
  WORKFLOW_SKILL_COUNT,
} from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: `Skills | ${SITE_NAME}`,
  description: SKILLS_DESCRIPTION,
  keywords: [
    SITE_NAME,
    "istmx skills",
    "agentic skills",
    "AI coding agents",
    "cursor skills",
    "claude code skills",
    `${CORE_SKILL_COUNT} engineering skills`,
    `${WORKFLOW_SKILL_COUNT} workflow guides`,
    ...SKILL_INVENTORY.map((entry) => entry.name),
  ],
  openGraph: {
    title: `Skills | ${SITE_NAME}`,
    description: SKILLS_DESCRIPTION,
    url: `${SITE_URL}/skills`,
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
