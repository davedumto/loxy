import type { Metadata } from 'next'
import '../src/index.css'

export const metadata: Metadata = {
  title: 'LV - Portfolio',
  description: 'A beautiful portfolio showcasing creative work',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}