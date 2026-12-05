import type { Metadata } from "next";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { EditorialHero } from "@/components/EditorialHero";
import { CoreSkillsList } from "@/components/core-skills-list";
import { SkillsDirectory } from "@/components/skills-directory";
import { DynamicFooter } from "@/components/editorial-footer";
import { SponsorInvitation } from "@/components/SponsorInvitation";
import { OtherProducts } from "@/components/OtherProducts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Modular Engineering Skills for AI Agents`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />
      <EditorialHero />
      <CoreSkillsList />
      <SkillsDirectory />
      <SponsorInvitation />
      <OtherProducts />
      <DynamicFooter />
    </main>
  );
}
