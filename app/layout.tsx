import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { SmoothScroll } from '@/components/providers/SmoothScroll'
import { Loader } from '@/components/ui/Loader'

export const metadata: Metadata = {
  title: 'Arvind Bhandari — Full Stack Developer',
  description: 'Full Stack Developer & Computer Science Engineer crafting exceptional digital experiences. Specializing in MERN stack, React, Next.js, and cutting-edge web technologies.',
  keywords: ['Arvind Bhandari', 'Full Stack Developer', 'React Developer', 'Next.js', 'MERN Stack', 'Portfolio'],
  authors: [{ name: 'Arvind Bhandari' }],
  creator: 'Arvind Bhandari',
  openGraph: {
    title: 'Arvind Bhandari — Full Stack Developer',
    description: 'Full Stack Developer & Computer Science Engineer crafting exceptional digital experiences.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arvind Bhandari — Full Stack Developer',
    description: 'Full Stack Developer & Computer Science Engineer crafting exceptional digital experiences.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">
        <Loader />
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
