import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Harshita Srivastava | Project Orbit",
    template: "%s | Project Orbit",
  },

  description:
    "Backend Engineer and Full Stack Developer building scalable software and meaningful digital experiences.",

  keywords: [
    "Harshita Srivastava",
    "Software Engineer",
    "Backend Developer",
    "Full Stack Developer",
    "Java",
    "Spring Boot",
    "MERN",
    "React",
    "Next.js",
    "Portfolio",
  ],

  authors: [{ name: "Harshita Srivastava" }],
  creator: "Harshita Srivastava",
  metadataBase: new URL("https://project-orbit.vercel.app"),

  openGraph: {
    title: "Harshita Srivastava | Project Orbit",
    description:
      "Backend Engineer and Full Stack Developer building scalable software and meaningful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full w-full overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),_transparent_25%),linear-gradient(180deg,#f8fbff_0%,#eef4ff_20%,#f8fafc_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_25%),linear-gradient(180deg,#020817_0%,#0f172a_20%,#020817_100%)] dark:text-slate-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
