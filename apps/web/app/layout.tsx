import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agentify - AI Agent Marketplace',
  description: 'Deploy AI agents in seconds with pre-built templates',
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
