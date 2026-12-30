import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { AppModalsProvider } from "@/components/app-modals-provider";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "SkillKwiz - How much do you know?",
  description:
    "SkillKwiz provides authenticated skill assessment solutions in secure testing centers for recruitment and employee development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppModalsProvider>
          <div className="flex min-h-dvh flex-col overflow-x-clip">
            <SiteHeader />
            <main className="flex-grow min-w-0">{children}</main>
            <SiteFooter />
          </div>
        </AppModalsProvider>
      </body>
    </html>
  );
}
