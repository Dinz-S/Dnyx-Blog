import Link from 'next/link'
import { posts } from '../../posts'

export const metadata = {
  title: 'Blog - My Simple Blog'
}

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-1">
        {posts.map(post => (
          <article
            key={post.slug}
            className="p-6 bg-white rounded-lg shadow-sm transition transform hover:shadow-lg hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              {post.category && (
                <span className="text-sm px-2 py-1 rounded-full bg-gray-100">{post.category}</span>
              )}
            </div>
            <p className="mt-2 text-gray-700">{post.excerpt}</p>
            <div className="mt-4">
              <Link className="text-blue-600 hover:underline" href={`/blog/${post.slug}`}>Read more →</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
