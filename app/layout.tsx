import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Knowt - Your AI Study Buddy | Chat with Your PDFs & Notes',
  description: 'Turn your PDFs, textbooks, and notes into your own personal AI teacher. Study smarter with Knowt - the AI-powered study companion that helps you learn faster.',
  keywords: 'AI study app, PDF chat, study buddy, flashcards, exam prep, RAG AI, student app, learning assistant',
  authors: [{ name: 'Knowt' }],
  openGraph: {
    title: 'Knowt - Your AI Study Buddy',
    description: 'Turn your PDFs, textbooks, and notes into your own personal AI teacher.',
    url: 'https://knowt.app',
    siteName: 'Knowt',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Knowt - Your AI Study Buddy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Knowt - Your AI Study Buddy',
    description: 'Turn your PDFs, textbooks, and notes into your own personal AI teacher.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}

