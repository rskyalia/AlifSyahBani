import type { Metadata } from "next"
import "./globals.css"
import "./scenes.css"
import localFont from "next/font/local"
import BackgroundScene from "@/components/BackgroundScene"
import Navbar from "@/components/Navbar"

export const metadata: Metadata = {
  title: {
    default: "Alif Sya’bani | Web developer",
    template: "%s | Alif Sya’bani",
  },
  description: "Alif Sya’bani is a web developer and Informatics Engineering student in Indonesia. His work includes a résumé builder, an interactive 3D portfolio and public speaking events.",
  icons: {
    icon: "/models/earth-icon.png",
    apple: "/models/earth-icon.png",
  },
}

const inter = localFont({
  src: "../public/fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} antialiased`}>
        <BackgroundScene />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
