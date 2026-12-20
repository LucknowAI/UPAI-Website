import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import WebMCP from "@/components/webmcp"
import { SITE_URL } from "@/lib/site-pages"

// Fonts are self-hosted, the same files the Lucknow AI Labs site uses:
// Inter for text and Plus Jakarta Sans for headings (both SIL Open Font
// License, see app/fonts). Latin-extended Inter covers accented names. The ₹
// sign has its own 1 KB file cut from it (inter-rupee): it is the only
// latin-extended character the site uses, and it used to pull in the whole
// 83 KB file on the home and Support pages.
// next/font needs the option values written out in full here.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
})
const interExt = localFont({
  src: "./fonts/inter-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter-ext",
  display: "swap",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20B8, U+20BA-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
})
const interRupee = localFont({
  src: "./fonts/inter-rupee-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter-rupee",
  display: "swap",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
})
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
})

const DESCRIPTION =
  "UPAI Labs Foundation is a Section 8 not-for-profit building AI and technology talent, open source and research in Uttar Pradesh, city by city, starting with Lucknow.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
  description: DESCRIPTION,
  applicationName: "UPAI Labs",
  authors: [{ name: "UPAI Labs Foundation" }],
  openGraph: {
    title: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "UPAI Labs",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/team.jpg", width: 1200, height: 617, alt: "The UPAI Labs team" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AILucknow",
    title: "UPAI Labs Foundation | AI talent and research in Uttar Pradesh",
    description: DESCRIPTION,
    images: ["/team.jpg"],
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN" className="dark">
      <body className={`${inter.variable} ${interRupee.variable} ${interExt.variable} ${jakarta.variable} font-sans min-h-screen bg-black text-white`}>
        {children}
        <WebMCP />
      </body>
    </html>
  )
}

