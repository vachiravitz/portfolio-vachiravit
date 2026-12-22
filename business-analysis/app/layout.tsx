import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./theme.css";
import "./case-study.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);

  return {
    metadataBase: baseUrl,
    title: {
      default: "Vachiravit Tuntipoonpon — Business Analyst",
      template: "%s | Vachiravit Tuntipoonpon",
    },
    description:
      "Business Analyst portfolio exploring user needs, product workflows, data, and delivery.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Connecting Problems to Product Decisions",
      description: "Business Analysis × Product Thinking",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Connecting Problems to Product Decisions",
      description: "Business Analysis × Product Thinking",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
