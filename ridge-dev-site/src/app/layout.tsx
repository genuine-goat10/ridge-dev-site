import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/config/company";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${COMPANY.legalName} | Mobile Applications & Digital Platforms`,
  description: `${COMPANY.legalName} is a Florida-based software development company building mobile apps and digital platforms including ApexBid and LeadRadar Miami.`,
  metadataBase: new URL(COMPANY.websiteUrl),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.legalName,
    legalName: COMPANY.legalName,
    url: COMPANY.websiteUrl,
    email: COMPANY.supportEmail,
    telephone: COMPANY.phoneHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.zip,
      addressCountry: COMPANY.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY.phoneHref,
      email: COMPANY.supportEmail,
      contactType: "customer support",
      availableLanguage: ["English", "Spanish"],
    },
  };

  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
