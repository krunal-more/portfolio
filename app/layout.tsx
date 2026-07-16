import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://krunal-more-portfolio.sachinkhatri9603.chatgpt.site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Krunal More — Mechanical Engineering & Leadership",
  description: "Portfolio of Krunal Mahesh More — mechanical engineering student, Student Council President, competition builder, prototype maker and M.A.X AI assistant creator.",
  openGraph: {
    title: "Krunal More — Mechanical Engineering & Leadership",
    description: "Machines. Leadership. Working systems.",
    type: "website",
    images: [{ url: `${siteUrl}/og.png`, width: 1536, height: 1024, alt: "Krunal More mechanical engineering portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krunal More — Mechanical Engineering & Leadership",
    description: "Machines. Leadership. Working systems.",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
