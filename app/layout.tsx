import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veltrio – Digital Agency | Best Software Company & CMMS Solutions",
  description:
    "Veltrio is a premium digital-first agency building scalable web, mobile, AI, and cloud solutions. Creators of MaintOrbit (Best CMMS & Factory Maintenance Software).",
  keywords: [
    "best cmms software tamilnadu", "best cmms software india", "factory maintenance software", 
    "best software company", "mobile web", "dharmapuri best software company", "mobile app development company", 
    "custom website and web development company", "salem", "hosur", "krishnagiri software company", 
    "mobile development", "web development", "cloud solutions", "digital marketing", "AI integration", 
    "digital agency", "React Native", "Next.js", "AWS", "DevOps", "UI/UX Design", "MaintOrbit", 
    "preventive maintenance", "work order management software", "Bengaluru software agency", "Tamil Nadu IT company"
  ].join(", "),
  authors: [{ name: "Veltrio" }],
  creator: "Veltrio",
  publisher: "Veltrio",
  robots: "index, follow",
  alternates: {
    canonical: "https://veltrio.in",
  },
  openGraph: {
    title: "Veltrio – Digital Agency & Software Solutions",
    description:
      "We build digital experiences that drive growth. Web, Mobile, AI, Cloud solutions, and Factory Maintenance (CMMS) tailored for modern businesses.",
    url: "https://veltrio.in",
    siteName: "Veltrio",
    images: [
      {
        url: "/icon.png",
        width: 800,
        height: 600,
        alt: "Veltrio Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veltrio – Digital Agency & Software Solutions",
    description: "Premium digital-first agency building scalable web, mobile, AI, and cloud solutions. Creators of MaintOrbit.",
    images: ["/icon.png"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
