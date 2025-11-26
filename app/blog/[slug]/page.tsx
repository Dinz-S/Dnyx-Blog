import Link from 'next/link'
import { posts } from '../../../posts'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const post = posts.find(p => p.slug === params.slug)
  return {
    title: post ? post.title : 'Post'
  }
}

export default function PostPage({ params }: Props) {
  const post = posts.find(p => p.slug === params.slug)
  if (!post) {
    return <div>Post not found</div>
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      {post.category && <div className="text-sm px-2 py-1 rounded bg-gray-100 inline-block">{post.category}</div>}
      <div className="prose">
        <p>{post.content}</p>
      </div>
      <div>
        <Link href="/blog" className="text-blue-600 hover:underline">← Back to blog</Link>
      </div>
    </div>
  )
}
