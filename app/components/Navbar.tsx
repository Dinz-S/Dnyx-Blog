'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const path = usePathname() || '/'
  const linkClass = (href: string) =>
    `px-3 py-2 rounded ${path === href ? 'underline font-semibold' : 'hover:underline'}`

  return (
    <nav className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-4">
        <div className="text-xl font-bold">
          <Link href="/">My Simple Blog</Link>
        </div>
        <div className="space-x-2">
          <Link className={linkClass('/')} href="/">Home</Link>
          <Link className={linkClass('/blog')} href="/blog">Blog</Link>
          <Link className={linkClass('/about')} href="/about">About</Link>
        </div>
      </div>
    </nav>
  )
}
