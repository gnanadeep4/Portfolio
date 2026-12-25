import { Inter } from 'next/font/google'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://gnanadeep4.github.io/Portfolio/'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s - Gnanadeep',
    default: 'Gnanadeep - Software Developer',
  },
  description:
    'Personal portfolio of Gnanadeep (gnanadeep4). Projects, skills, and developer profile.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Gnanadeep - Software Developer',
    description:
      'Personal portfolio of Gnanadeep (gnanadeep4). Projects, skills, and developer profile.',
    siteName: 'Gnanadeep Portfolio',
  },
  twitter: {
    card: 'summary',
    title: 'Gnanadeep - Software Developer',
    description:
      'Personal portfolio of Gnanadeep (gnanadeep4). Projects, skills, and developer profile.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex h-full bg-zinc-50 font-sans dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
