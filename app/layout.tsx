import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Job Pilot - AI-Powered Job Search Platform",
  description: "Find the right job faster with AI working for you. Job Pilot centralizes job listings and uses intelligent agents to personalize, track, and automate your job search.",
  keywords: ["job search", "AI jobs", "job board", "career", "employment", "automated applications"],
  openGraph: {
    title: "Job Pilot - AI-Powered Job Search",
    description: "Let AI handle the busywork — you focus on the interviews",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}