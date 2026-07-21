import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SNAG DXB | Dubai's Trusted Property Inspection Experts",
  description:
    "Professional property snagging inspections in Dubai — apartments, villas, commercial properties, handover and DLP inspections. 500+ checkpoints, digital reports within 24 hours, thermal imaging technology.",
  keywords: [
    "property snagging Dubai",
    "handover inspection Dubai",
    "villa inspection Dubai",
    "DLP inspection",
    "snagging company Dubai",
  ],
  openGraph: {
    title: "SNAG DXB | Dubai's Trusted Property Inspection Experts",
    description:
      "Professional property snagging inspections with comprehensive digital reports delivered within 24 hours.",
    locale: "en_AE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
