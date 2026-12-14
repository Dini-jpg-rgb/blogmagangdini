import { ClipboardGrid } from "@/components/ClipboardGrid";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ReflectionSpread } from "@/components/ReflectionSpread";
import { getAllWeeks } from "@/lib/logbook";
import { getProjectThumbnails } from "@/lib/project-thumbnails";

export default async function HomePage() {
  const [weeks, projectThumbnails] = await Promise.all([
    getAllWeeks(),
    getProjectThumbnails(),
  ]);
  const isDev = process.env.NODE_ENV === "development";

  return (
    <>
      <Navbar />
      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <ClipboardGrid weeks={weeks} />
        <ProjectShowcase thumbnails={projectThumbnails} isDev={isDev} />
        <ReflectionSpread />
      </main>
      <Footer />
    </>
  );
}
