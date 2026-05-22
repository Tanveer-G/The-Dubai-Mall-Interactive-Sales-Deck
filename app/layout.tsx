// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'
import { ModalProvider } from '@/context/ModalContext'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tanveer-portfolio.vercel.app/?utm_source=dubai_mall_deck&utm_medium=website&utm_campaign=dubai_mall_deck'),

  title: {
    default: 'The Dubai Mall | Interactive Sales Deck',
    template: '%s | The Dubai Mall',
  },

  description:
    "Interactive sales deck for retail tenants, sponsors, and event partners at The Dubai Mall — the world's most visited destination.",

  applicationName: 'The Dubai Mall Sales Deck',

  keywords: [
    'Dubai Mall',
    'retail leasing',
    'luxury retail',
    'Downtown Dubai',
    'mall sponsorship',
    'event partnerships',
    'interactive sales deck',
    'UAE retail',
  ],

  authors: [
    {
      name: 'Tanveer H.',
      url: 'https://tanveer-portfolio.vercel.app/?utm_source=dubai_mall_deck&utm_medium=website&utm_campaign=dubai_mall_deck',
    },
  ],

  creator: 'Tanveer H.',
  publisher: 'Tanveer H.',

  category: 'business',

  alternates: {
    canonical: '/',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    title: 'The Dubai Mall | Interactive Sales Deck',
    description:
      'Where global brands meet 100+ million visitors annually.',
    url: 'https://www.th-dubai-mall.com?utm_source=og_dubai_mall_deck&utm_medium=og&utm_campaign=dubai_mall_deck',
    siteName: 'The Dubai Mall Sales Deck',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'The Dubai Mall Interactive Sales Deck',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'The Dubai Mall | Interactive Sales Deck',
    description:
      'Interactive retail, sponsorship & event partnership presentation.',
    creator: '@yourhandle',
    images: ['/og-image.jpg'],
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',

  appleWebApp: {
    capable: true,
    title: 'Dubai Mall Deck',
    statusBarStyle: 'black-translucent',
  },

  formatDetection: {
    telephone: false,
  },

  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body>
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  )
}