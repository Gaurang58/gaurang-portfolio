import type { Metadata } from "next";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gaurang-jagtap.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Gaurang Jagtap | Software Engineer",
    template: "%s | Gaurang Jagtap",
  },
  description:
    "Full-stack and cloud-native software engineer working across APIs, React, Java, Node.js, Azure, Kubernetes, and CI/CD.",
  keywords: [
    "Gaurang Jagtap",
    "Software Engineer",
    "Full-stack Engineer",
    "Cloud Engineer",
    "Node.js",
    "Java",
    "React",
    "Azure",
  ],
  authors: [{ name: "Gaurang Jagtap" }],
  creator: "Gaurang Jagtap",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: "Gaurang Jagtap | Software Engineer",
    description: "Reliable full-stack systems, cloud infrastructure, and automated delivery.",
    url: baseUrl,
    siteName: "Gaurang Jagtap",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurang Jagtap | Software Engineer",
    description: "Reliable full-stack systems, cloud infrastructure, and automated delivery.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
