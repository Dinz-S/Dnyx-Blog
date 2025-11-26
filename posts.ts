export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category?: string;
};

export const posts: Post[] = [
  {
    slug: "first-post",
    title: "My First Post",
    excerpt: "This is my first blog post…",
    content: "Welcome to my first post! This is the full content of the first post. Add more paragraphs here.",
    category: "General"
  },
  {
    slug: "learning-nextjs",
    title: "Learning Next.js",
    excerpt: "Notes about the journey…",
    content: "Notes, tips and things I learned while building with Next.js App Router.",
    category: "Dev"
  },
  {
    slug: "tailwind-tips",
    title: "Tailwind Tips",
    excerpt: "Some basic Tailwind tricks…",
    content: "Useful tailwind utilities and patterns I use daily.",
    category: "CSS"
  }
];
