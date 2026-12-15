import type { Metadata } from "next"
import "./globals.css"
import "./scenes.css"
import localFont from "next/font/local"
import { ThemeProvider } from "@/components/ThemeContext"
import BackgroundScene from "@/components/BackgroundScene"

export const metadata: Metadata = {
  title: "Alif Sya’bani | Developer & Designer",
  description: "Explore Alif Sya’bani’s web projects, design work and public speaking achievements.",
  icons: {
    icon: "/moon.jpg",
    shortcut: "/moon.jpg",
    apple: "/moon.jpg",
  },
}

const cabinet = localFont({
  src: [
    {
      path: "../public/fonts/CabinetGrotesk-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-cabinet",
})

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${cabinet.variable} font-cabinet antialiased`}>
        <ThemeProvider>
          <BackgroundScene />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
