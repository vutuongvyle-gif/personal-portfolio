import { BioSection } from "@/components/BioSection";
import { BlogSection } from "@/components/BlogSection";
import { NewsSection } from "@/components/NewsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <BioSection />
      <BlogSection />
      <NewsSection />
      <ExperienceSection />
      <ProjectsSection />
    </>
  );
}
