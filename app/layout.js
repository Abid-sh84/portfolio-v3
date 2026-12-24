import { Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import JsonLd from "@/components/shared/JsonLd";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

// the display and text fonts load in components/layout/Shell.jsx; this one is for code in blog posts
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.abids.tech";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Abid Shaikh — Full Stack Developer",
  description:
    "Full stack developer in Thane, India, building fast, reliable web products with real-time and AI features, from idea to deployment.",
  // keywords intentionally omitted — Google ignores this tag; it's legacy bloat
  authors: [{ name: "Abid Shaikh", url: "https://github.com/Abid-sh84" }],
  creator: "Abid Shaikh",
  icons: {
    icon: "/icon-96.png",
    shortcut: "/icon-96.png",
    apple: "/apple-icon-180.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Abid Shaikh — Full Stack Developer",
    description:
      "Full stack developer in Thane, India, building fast, reliable web products with real-time and AI features, from idea to deployment.",
    siteName: "Abid Shaikh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abid Shaikh — Full Stack Developer",
    description: "Full Stack Developer | Web Apps | AI Integration",
    creator: "@shkabid40",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "CyYTp5fhSZXsYxieb5SH-4WDADdzZtSmdF8A8-Hj05k",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={geistMono.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* llms.txt — LLM-readable site summary for AI agents and crawlers */}
        <link rel="help" type="text/plain" href="/llms.txt" />
        <JsonLd data={siteGraph} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider
          attribute="class"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
