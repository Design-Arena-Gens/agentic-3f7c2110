import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Automation for SMB Manufacturers | Apex Automations",
    template: "%s | Apex Automations"
  },
  description: "We design, deploy, and maintain practical automation for small and mid-sized manufacturers. Increase throughput, reduce errors, and scale reliably.",
  openGraph: {
    title: "Automation for SMB Manufacturers | Apex Automations",
    description: "Practical, ROI-focused automation for small and mid-size manufacturing.",
    url: "https://agentic-3f7c2110.vercel.app",
    siteName: "Apex Automations",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "Apex Automations" }
    ],
    locale: "en_US",
    type: "website"
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png"
  },
  metadataBase: new URL("https://agentic-3f7c2110.vercel.app")
};

export const viewport: Viewport = {
  themeColor: "#1d6df2",
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
