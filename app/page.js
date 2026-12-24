import Shell from "@/components/layout/Shell";
import Hero from "@/components/home/Hero";
import Showreel from "@/components/home/Showreel";
import Toolkit from "@/components/home/Toolkit";
import Exploring from "@/components/home/Exploring";
import ProjectStack from "@/components/home/ProjectStack";
import BlogSection from "@/components/home/BlogSection";
import CreatorRing from "@/components/home/CreatorRing";
import { SITE_URL } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: { type: "website", locale: "en_IN", siteName: "Abid Shaikh", url: SITE_URL, title: "Abid Shaikh — Full Stack Developer", description: "Full stack developer in Thane, India, building fast, reliable web products with real-time and AI features, from idea to deployment." },
};

// Extra sections go between any two of these.
export default function Home() {
  return (
    <Shell>
      <Hero />
      <Showreel />
      <Toolkit />
      <Exploring />
      <ProjectStack />
      <BlogSection />
      <CreatorRing />
    </Shell>
  );
}
