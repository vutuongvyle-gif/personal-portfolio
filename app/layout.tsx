import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const SITE_URL = "https://serenavyle.vercel.app";
const SITE_DESCRIPTION =
  "Personal portfolio of Serena Le, Data & AI Engineer at Fletcher Building (PlaceMakers) in Auckland, New Zealand. AI platforms, multi-agent systems, cloud data engineering, and applied machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Serena Le - Data & AI Engineer",
    template: "%s | Serena Le",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Serena Le - Data & AI Engineer",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Serena Le",
    type: "website",
    locale: "en_NZ",
  },
  twitter: {
    card: "summary",
    title: "Serena Le - Data & AI Engineer",
    description: SITE_DESCRIPTION,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        id="top"
        className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-slate-900 dark:text-slate-50 antialiased selection:bg-primary-100 dark:selection:bg-primary-900/50"
      >
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
