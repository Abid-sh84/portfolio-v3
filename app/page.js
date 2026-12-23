import Shell from "@/components/layout/Shell";
import Hero from "@/components/home/Hero";
import Showreel from "@/components/home/Showreel";
import Toolkit from "@/components/home/Toolkit";
import WorkRing from "@/components/home/WorkRing";
import ProjectStack from "@/components/home/ProjectStack";
import BlogSection from "@/components/home/BlogSection";
import CreatorRing from "@/components/home/CreatorRing";

// Extra sections go between any two of these.
export default function Home() {
  return (
    <Shell>
      <Hero />
      <Showreel />
      <Toolkit />
      <WorkRing />
      <ProjectStack />
      <BlogSection />
      <CreatorRing />
    </Shell>
  );
}
