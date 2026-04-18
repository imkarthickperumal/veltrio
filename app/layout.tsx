import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veltrio – Digital Agency | Web, Mobile, AI & Cloud Solutions",
  description:
    "Veltrio is a premium digital-first agency building scalable web, mobile, AI and cloud solutions for startups and enterprises. Based in Bengaluru.",
  keywords: "dharmapuri best software company, mobile app development company, custom website and web development company, salem, hosur, krishnagiri software company, mobile development, web, cloud, digital marketing, AI, cloud solutions, digital agency",
  openGraph: {
    title: "Veltrio – Digital Agency",
    description:
      "We build digital experiences that drive growth. Web, Mobile, AI & Cloud solutions tailored for modern businesses.",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
