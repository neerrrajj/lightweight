import type { Metadata } from "next";
import { Noto_Serif_Display, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const notoSerifDisplay = Noto_Serif_Display({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "lightweight",
  description: "we build data-driven systems that run companies",
  keywords: [
    "data systems",
    "business automation",
    "analytics",
    "infrastructure",
    "lightweight",
    "ai",
  ],
  authors: [{ name: "lightweight" }],
  creator: "lightweight",
  // TODO: Replace with your actual domain
  metadataBase: new URL("https://lightweight.work"),
  openGraph: {
    type: "website",
    locale: "en_US",
    // TODO: Replace with your actual domain
    url: "https://lightweight.work",
    siteName: "lightweight",
    title: "lightweight - we build data-driven systems that run companies",
    description:
      "lightweight builds data-driven systems that help companies operate more efficiently.",
    images: [
      {
        url: "/og-image.png",
        width: 1050,
        height: 600,
        alt: "lightweight - data-driven systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "lightweight - we build data-driven systems that run companies",
    description:
      "lightweight builds data-driven systems that help companies operate more efficiently.",
    images: ["/og-image.png"],
    creator: "@lightweight",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${notoSerifDisplay.variable} ${bricolageGrotesque.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
