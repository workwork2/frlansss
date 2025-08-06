import type { Metadata } from 'next'
import { Inter, Kumbh_Sans } from 'next/font/google'
import '@/styles/globals.scss'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family-base',
})

const kumbhSans = Kumbh_Sans({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-family-accent',
})

export const metadata: Metadata = {
  title: 'My SCSS App',
  description: 'Одностраничный сайт на Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} ${kumbhSans.variable}`}>
        {children}
      </body>
    </html>
  )
}
