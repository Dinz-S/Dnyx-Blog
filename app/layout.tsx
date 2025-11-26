import '../styles/globals.css'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'My Simple Blog',
  description: 'A small blog built with Next.js and Tailwind',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
