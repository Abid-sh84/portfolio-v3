// Shared frame for every page: fonts, styles, fixed chrome and the closing footer.
import { IBM_Plex_Mono, Inter_Tight, Outfit } from "next/font/google";
import Frame from "./Frame";
import Finale from "./Finale";
import "@/styles/studio.css";
import "@/styles/pages.css";
import "@/styles/ask.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-display" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-text" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-label" });

export default function Shell({ children }) {
  return (
    <div className={`studio ${outfit.variable} ${interTight.variable} ${plexMono.variable}`}>
      <Frame />
      <main id="main-content">{children}</main>
      <Finale />
    </div>
  );
}
