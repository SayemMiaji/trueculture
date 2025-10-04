import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'True Marketing — Full‑Service Marketing, Production & Web',
  description: 'We design systems that turn attention into revenue—combining media buying, content production, and high‑performance web to grow your pipeline.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'True Marketing',
    description: 'Full‑service marketing, production & web',
    url: 'https://example.com',
    siteName: 'True Marketing',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gradient-to-b from-neutral-50 to-white text-neutral-900 dark:from-neutral-900 dark:to-neutral-950 dark:text-white">
        {children}
      </body>
    </html>
  )
}
