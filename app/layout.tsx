import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { BottomNav } from "@/components/BottomNav";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "KidMap — The Development Companion for Modern Parents",
  description:
    "A personalized GPS for raising your child. KidMap remembers everything about your child and answers: what does MY child need today?",
  applicationName: "KidMap",
  appleWebApp: { capable: true, title: "KidMap", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1419" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <AppProvider>
          <div className="mx-auto min-h-dvh w-full max-w-app px-4 pb-28 pt-3">{children}</div>
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
