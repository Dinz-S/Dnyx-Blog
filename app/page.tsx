import Link from 'next/link'

export const metadata = {
  title: 'Home - My Simple Blog'
}

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto text-center space-y-6 py-8">
      <h1 className="text-4xl font-bold">My Simple Blog</h1>
      <p className="text-lg">Welcome! This is a small blog built with Next.js App Router and Tailwind CSS.</p>
      <div>
        <Link href="/blog" className="inline-block px-5 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
          Go to Blog
        </Link>
      </div>
    </div>
  )
}
