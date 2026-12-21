import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { person } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const title = `${person.name} | ${person.role}`;
const description =
  "Data analyst in Multan, Pakistan building app analytics, Looker Studio, Power BI and Tableau dashboards, and n8n automations. Open to full-time and freelance work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "profile", siteName: person.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#f8f6ef", colorScheme: "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
  url: siteUrl,
  sameAs: [person.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  alumniOf: "Bahauddin Zakariya University",
  knowsAbout: ["Data Analysis", "Business Intelligence", "Power BI", "Tableau", "SQL", "Python", "Google Analytics 4", "n8n"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
