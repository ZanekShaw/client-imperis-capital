import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import config from '../../config'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
})

export const metadata = {
  title: config.businessName,
  description: `${config.businessName} — boutique investment advisory across property, structure, and business growth.`,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
