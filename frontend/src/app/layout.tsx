import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://softzoof.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SoftZoof — Ideas to Impact. | Digital Product & Software Studio",
    template: "%s | SoftZoof",
  },
  description:
    "SoftZoof is a founder-led digital product and software development studio. We design, develop and deliver web apps, mobile apps, SaaS platforms, and AI systems.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SoftZoof",
    title: "SoftZoof — Ideas to Impact.",
    description:
      "We design, develop and deliver digital products that help businesses grow.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoftZoof — Ideas to Impact.",
    description:
      "Founder-led digital product and software development studio serving clients in India and worldwide.",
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SoftZoof",
    url: siteUrl,
    slogan: "Ideas to Impact.",
    description:
      "We design, develop and deliver digital products that help businesses grow.",
    email: "hello@softzoof.com",
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#111827] antialiased selection:bg-[#EBF2FF] selection:text-[#0052CC]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
