import type { Metadata } from "next";
import {
  CORE_SKILL_COUNT,
  SITE_NAME,
  SITE_URL,
  WORKFLOW_SKILL_COUNT,
} from "@/lib/site-metadata";

const DESCRIPTION =
  `Support the open source ${SITE_NAME} framework: ${CORE_SKILL_COUNT} core skills and ` +
  `${WORKFLOW_SKILL_COUNT} workflow guides for AI coding agents.`;

export const metadata: Metadata = {
  title: `Sponsor ${SITE_NAME}`,
  description: DESCRIPTION,
  keywords: [`${SITE_NAME} sponsor`, "open source sponsorship", "developer tools"],
  openGraph: {
    title: `Sponsor ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/sponsor`,
  },
};

export default function SponsorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
