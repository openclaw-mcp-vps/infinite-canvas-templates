import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Infinite Canvas Templates — Pre-built templates for Obsidian, Miro & Figma',
  description: 'Browse and download professional infinite canvas templates for Obsidian Canvas, Miro, and Figma. Brainstorming, project planning, research, and more.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6b55872b-6de5-4b49-b41a-f96f32b82358"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
