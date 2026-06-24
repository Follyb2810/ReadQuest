import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Baloo_2 } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { PWAInstallPrompt } from "@/components/shared/pwa-install-prompt";
import { OfflineIndicator } from "@/components/shared/online-status";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ReadQuest — Adventure Begins With Every Story",
  description:
    "Discover magical books, exciting adventures, and fun learning experiences made just for kids ages 3–12.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ReadQuest",
  },
};

export const viewport: Viewport = {
  themeColor: "#7C3AED",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fredoka.variable} ${nunito.variable} ${baloo.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>
          <OfflineIndicator />
          {children}
          <PWAInstallPrompt />
        </AppProviders>
      </body>
    </html>
  );
}
