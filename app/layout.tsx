import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, IBM_Plex_Mono, Newsreader } from 'next/font/google'
import './globals.css'

const news = Newsreader({
  subsets: ['latin'],
  variable: '--font-news',
  display: 'swap',
  axes: ['opsz'],
  style: ['normal', 'italic'],
})

const dm = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
})

const plex = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex',
  display: 'swap',
})

const TITLE = 'Ishika Nahar: Computational Neuroscience, Machine Learning & Healthcare AI'
const DESCRIPTION =
  'Cognitive Science Honors student at UC San Diego, double majoring in Cognitive Science and Neurobiology. I study how the brain shapes behavior and build machine learning systems for neuroscience and healthcare.'

const SHARE_TITLE = 'Ishika Nahar | Computational Neuroscience & Healthcare AI'
const SHARE_DESCRIPTION = 'UC San Diego Cognitive Science and Neurobiology student building machine learning for neuroscience and healthcare.'
const SHARE_IMAGE = { url: '/share.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: 'Ishika Nahar beside a 3D brain' }

export const metadata: Metadata = {
  metadataBase: new URL('https://ishikanahar.com'),
  title: { default: TITLE, template: '%s · Ishika Nahar' },
  description: DESCRIPTION,
  keywords: [
    'Ishika Nahar',
    'Computational Neuroscience',
    'Neural Decoding',
    'Behavioral Machine Learning',
    'Healthcare AI',
    'AI Evaluation',
    'UC San Diego',
  ],
  authors: [{ name: 'Ishika Nahar' }],
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    siteName: 'Ishika Nahar',
    type: 'website',
    locale: 'en_US',
    url: 'https://ishikanahar.com',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#f7f7f2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${news.variable} ${dm.variable} ${plex.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
