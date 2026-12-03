import {
  getSiteData,
  getExperience,
  getFeaturedProjects,
  getStandardProjects,
  getSkillGroups,
} from "@/lib/content";
import { getAchievements } from "@/content/achievements";
import { Hero } from "@/components/home/hero";
import { PortfolioCover } from "@/components/home/portfolio-cover";
import { ExperienceSection } from "@/components/experience/experience-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { SkillsSection } from "@/components/skills/skills-section";
import { AchievementsSection } from "@/components/home/achievements-section";
import { ContactSection } from "@/components/home/contact-section";

export default function Home() {
  const site = getSiteData();
  const experience = getExperience();
  const featuredProjects = getFeaturedProjects();
  const standardProjects = getStandardProjects();
  const skillGroups = getSkillGroups();
  const achievements = getAchievements();

  return (
    <div className="flex flex-col">
      <PortfolioCover />
      <Hero site={site} />

      <div className="border-t border-border/50">
        <ExperienceSection experience={experience} />
      </div>

      <div className="border-t border-border/50">
        <ProjectsSection featured={featuredProjects} standard={standardProjects} />
      </div>

      <div className="border-t border-border/50">
        <SkillsSection groups={skillGroups} />
      </div>

      <div className="border-t border-border/50">
        <AchievementsSection achievements={achievements} />
      </div>

      <div className="border-t border-border/50">
        <ContactSection site={site} />
      </div>
    </div>
  );
}
