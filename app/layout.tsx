import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://justin-scott.dev"),
  title: {
    default: "Justin Scott — Software Engineer, LLM Features and Agents",
    template: "%s | Justin Scott",
  },
  description:
    "I ship LLM features and agents, and prove they work with evals before a customer relies on them. LeaseTrace: 97% precision and recall on held-out leases, 0 fabricated citations. 7,000 users on a live election site, 10,500+ mod downloads. Open to forward deployed and AI engineer roles.",
  keywords: [
    "Justin Scott",
    "Forward Deployed Engineer",
    "AI Engineer",
    "LLM Evals",
    "Agents",
    "Claude Code",
    "System Design",
    "Full-Stack Engineer",
    "Claude",
    "RAG",
    "LangGraph",
    "MCP",
    "Next.js",
    "TypeScript",
    "Spring Boot",
    "FastAPI",
    "React Native",
    "Expo",
    "St. Petersburg",
    "Tampa Bay",
    "Portfolio",
  ],
  authors: [{ name: "Justin Scott" }],
  creator: "Justin Scott",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://justin-scott.dev",
    siteName: "Justin Scott",
    title: "Justin Scott — Software Engineer, LLM Features and Agents",
    description:
      "I ship LLM features and agents, and prove they work with evals before a customer relies on them. Open to forward deployed and AI engineer roles, remote or hybrid.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Justin Scott, software engineer for LLM features and agents. 97% precision and recall on held-out leases, 7,000 election-site users, 10,500+ mod downloads.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Justin Scott — Software Engineer, LLM Features and Agents",
    description:
      "I ship LLM features and agents, and prove they work with evals before a customer relies on them. Open to forward deployed and AI engineer roles, remote or hybrid.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Mark JS as available before paint so reveal animations only hide
            content when they can also un-hide it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Justin Scott",
              jobTitle: "Software Engineer",
              email: "jscottwv@gmail.com",
              url: "https://justin-scott.dev",
              address: {
                "@type": "PostalAddress",
                addressLocality: "St. Petersburg",
                addressRegion: "FL",
                addressCountry: "US",
              },
              sameAs: [
                "https://www.linkedin.com/in/justin-scott12",
                "https://github.com/justinscott12",
                "https://www.npmjs.com/~justinscott12",
              ],
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "West Virginia University",
              },
              description:
                "Software engineer who ships LLM features and agents and proves they work with evals. 4+ years at Idemia-NSS. TypeScript, Python, Java.",
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-paper-2 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink dark:focus:bg-surface dark:focus:text-paper"
        >
          Skip to content
        </a>
        <ScrollReveal />
        <Header />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

