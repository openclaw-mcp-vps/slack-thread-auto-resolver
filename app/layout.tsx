import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Thread Auto-Resolver — Auto-close stale Slack threads with AI',
  description: 'Monitors Slack threads and automatically suggests closures or escalations based on conversation patterns. Built for engineering managers and team leads.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4e4b4b26-a564-42a1-9f4c-4dd3101f0d02"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
