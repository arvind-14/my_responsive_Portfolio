import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor }  from '@/components/ui/CustomCursor'
import { SmoothScroll }  from '@/components/providers/SmoothScroll'
import { Loader }        from '@/components/ui/Loader'

export const metadata: Metadata = {
  title: {
    default: 'Arvind Bhandari — Software Engineer',
    template: '%s | Arvind Bhandari',
  },
  description:
    'Senior Software Engineer with ~3 years shipping scalable backend systems, real-time WebSocket/MQTT pipelines, cross-platform mobile apps, and cloud infrastructure across FinTech, HealthTech, eCommerce & IoT. Based in Delhi, India.',
  keywords: [
    'Arvind Bhandari', 'Software Engineer', 'Backend Engineer',
    'Node.js', 'React Native', 'WebSocket', 'MQTT', 'AWS', 'GCP',
    'FinTech', 'HealthTech', 'IoT', 'Delhi', 'India', 'Hire',
  ],
  authors: [{ name: 'Arvind Bhandari', url: 'https://github.com/arvind-14' }],
  creator: 'Arvind Bhandari',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Arvind Bhandari — Software Engineer',
    description: 'Senior Software Engineer — distributed systems, real-time pipelines, cross-platform mobile, cloud infrastructure.',
    siteName: 'Arvind Bhandari Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arvind Bhandari — Software Engineer',
    description: 'Senior Software Engineer — Node.js · React Native · AWS · WebSocket/MQTT',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#06060a" />
      </head>
      <body className="noise">
        <Loader />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
