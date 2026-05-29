import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import StickyCTA from "@/components/layout/StickyCTA"
import WhatsAppButton from "@/components/layout/WhatsAppButton"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "InspireIT | Enterprise Cloud, Security & AI Solutions",
    template: "%s | InspireIT",
  },
  description:
    "Enterprise cloud, cybersecurity, AI, and managed IT services built for modern businesses. Azure and AWS consulting by certified architects in Bengaluru, India.",
  keywords: [
    "Azure consultants Bangalore",
    "AWS consulting India",
    "cybersecurity company Bangalore",
    "managed IT services India",
    "SOC services India",
    "cloud migration services",
    "DevOps consulting",
    "AI automation company India",
  ],
  openGraph: {
    title: "InspireIT | Enterprise Cloud, Security & AI Solutions",
    description:
      "Enterprise cloud, cybersecurity, AI, and managed IT services built for modern businesses.",
    url: "https://inspireit.in",
    siteName: "InspireIT",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "InspireIT | Enterprise Cloud, Security & AI Solutions",
    description:
      "Enterprise cloud, cybersecurity, AI, and managed IT services built for modern businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "InspireIT",
              url: "https://inspireit.in",
              logo: "https://inspireit.in/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9620890999",
                contactType: "sales",
                email: "info@inspireit.in",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "3rd Floor, SAB Chamber, 103, above ICICI Bank, R.M.V. 2nd Stage",
                addressLocality: "Bengaluru",
                addressRegion: "Karnataka",
                postalCode: "560094",
                addressCountry: "IN",
              },
              sameAs: [
                "https://linkedin.com/company/inspireit",
                "https://twitter.com/inspireit",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCTA />
        <WhatsAppButton />
      </body>
    </html>
  )
}
