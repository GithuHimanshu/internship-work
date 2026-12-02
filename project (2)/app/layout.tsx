import { Analytics } from '@vercel/analytics/next'
import { Barlow_Condensed, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const bodyFont = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const displayFont = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Forme | Gym Management Software for Independent Studios',
    template: '%s | Forme',
  },
  description: 'See how Forme brings gym memberships, class schedules, trainer rosters, and attendance into one clear workspace. Explore interactive owner, trainer, and member previews.',
  applicationName: 'Forme',
  keywords: ['gym management software', 'fitness studio management', 'class scheduling software', 'gym member management', 'gym owner dashboard', 'trainer roster'],
  openGraph: {
    title: 'Forme | Gym Management Software for Independent Studios',
    description: 'Memberships, class schedules, trainer rosters, and attendance in one clear studio workspace.',
    siteName: 'Forme',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forme | Gym Management Software for Independent Studios',
    description: 'Explore interactive owner, trainer, and member previews for studio operations.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fff6f3',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
