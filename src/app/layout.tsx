import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const deployedHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const metadata: Metadata = {
  metadataBase: new URL(deployedHost ? `https://${deployedHost}` : "http://localhost:3000"),
  title: "Ramesh Nayak Rathlavath | AI Engineer",
  description:
    "AI engineering work by Ramesh Nayak Rathlavath at Centific and beyond. Multi-agent systems, real-time voice, agent evaluation and a language model built from scratch.",
  authors: [{ name: "Ramesh Nayak Rathlavath" }],
};

// Apply a saved preference before the first paint, including when storage is blocked.
const themeScript = `try { if(localStorage.getItem('rn-theme') === 'light') document.documentElement.dataset.theme = 'light' } catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
